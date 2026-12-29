/* Listing page — built to sell the stay, then make booking feel like the
   obvious next step.

   Flow: full-bleed hero → overlapping stat strip → photo mosaic (opens a
   full lightbox) → story/sleeping/amenities on the left with a *sticky
   booking card* on the right that follows you all the way down. The
   calendar and the booking card share one date selection, and the card
   checks that selection against the live Airbnb calendar before it ever
   lets the guest send an enquiry — so they see the dates are free, or a clear
   "those dates are taken", before anything is sent. The enquiry is emailed to
   the team (see enquiry.js / server.py); there is no online payment.

   A long, scannable page: a listing needs room. */

const FEATURE_ICONS = [
  [/sea view|ocean/i, 'waves'], [/beach/i, 'sun'], [/balcon/i, 'sunset'], [/braai/i, 'flame'],
  [/wifi/i, 'wifi'], [/kitchen/i, 'utensils'], [/parking/i, 'car'], [/workspace/i, 'laptop'],
  [/jacuzzi|hot tub/i, 'bath'], [/kids/i, 'baby'], [/pet/i, 'paw-print'], [/garden/i, 'trees'],
  [/deck/i, 'leaf'], [/entire place/i, 'key'],
];
const featureIcon = (label) => (FEATURE_ICONS.find(([re]) => re.test(label)) || [null, 'sparkles'])[1];

const toKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const keyToDate = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const nightsBetween = (a, b) => Math.round((keyToDate(b) - keyToDate(a)) / 86400000);
const fmtShort = (k) => keyToDate(k).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

/* Live availability, sourced from each property's Airbnb iCal export.
   Airbnb's .ics endpoint doesn't send Access-Control-Allow-Origin, so the
   browser can't fetch it cross-origin — server.py (this project's local dev
   server) proxies /api/availability/<slug>, fetching the real .ics
   server-side and returning parsed busy-date ranges as same-origin JSON.
   On static hosting (GitHub Pages) there is no /api, so we fall back to
   data/availability/<slug>.json, which a scheduled GitHub Action keeps fresh. */
function useAvailability(slug) {
  const [state, setState] = React.useState({ status: 'loading', ranges: [], fetchedAt: null });
  React.useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', ranges: [], fetchedAt: null });
    const get = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error('bad response'); return r.json(); });
    get(`/api/availability/${slug}`)
      .catch(() => get(`../../data/availability/${slug}.json`))
      .then((data) => { if (!cancelled) setState({ status: 'ready', ranges: data.ranges || [], fetchedAt: data.fetchedAt }); })
      .catch(() => { if (!cancelled) setState({ status: 'error', ranges: [], fetchedAt: null }); });
    return () => { cancelled = true; };
  }, [slug]);
  return state;
}

/* True if any *night* in [start, end) falls inside a booked range. */
function rangeHasBooking(start, end, ranges) {
  for (let d = keyToDate(start); toKey(d) < end; d.setDate(d.getDate() + 1)) {
    const k = toKey(d);
    if (ranges.some((r) => k >= r.start && k < r.end)) return true;
  }
  return false;
}

function MonthGrid({ year, month, today, ranges, start, end, onPick }) {
  const label = new Date(year, month, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const lead = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => new Date(year, month, i + 1))];
  const isBusy = (k) => ranges.some((r) => k >= r.start && k < r.end);

  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, textAlign: 'center', marginBottom: 14 }}>{label}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginBottom: 6 }}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w, i) => (
          <div key={i} style={{ textAlign: 'center', font: 'var(--text-caption)', color: 'var(--text-muted)' }}>{w}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3 }}>
        {cells.map((date, i) => {
          if (!date) return <div key={i} />;
          const k = toKey(date);
          const past = date < today;
          const busy = isBusy(k);
          const isStart = k === start;
          const isEnd = k === end;
          const inside = start && end && k > start && k < end;
          // a booked night can't be a check-in, but it can be a check-out (the next guest arrives that day)
          const clickable = !past && (!busy || (start && !end && k > start));
          return (
            <button
              key={i}
              disabled={!clickable}
              onClick={() => onPick(k)}
              style={{
                aspectRatio: '1', border: 'none', borderRadius: 2, font: 'var(--text-body-sm)',
                cursor: clickable ? 'pointer' : 'default', padding: 0,
                background: isStart || isEnd ? 'var(--noble-yellow)' : inside ? 'rgba(255,193,45,0.28)' : busy && !past ? 'var(--surface-sunken)' : 'transparent',
                color: isStart || isEnd ? 'var(--charcoal-black)' : past || busy ? 'var(--text-muted)' : 'var(--text-primary)',
                fontWeight: isStart || isEnd ? 700 : 400,
                textDecoration: busy && !past && !isStart && !isEnd ? 'line-through' : 'none',
                opacity: past ? 0.3 : 1,
              }}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AvailabilityCalendar({ status, ranges, fetchedAt, start, end, onPick }) {
  const [offset, setOffset] = React.useState(0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const a = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const b = new Date(today.getFullYear(), today.getMonth() + offset + 1, 1);
  const navBtn = (label, onClick, disabled, icon) => (
    <button onClick={onClick} disabled={disabled} aria-label={label} style={{ background: 'none', border: 'none', padding: 6, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.3 : 1, color: 'var(--text-primary)' }}>
      <i data-lucide={icon} style={{ width: 18, height: 18 }} />
    </button>
  );

  return (
    <div style={{ border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: 'var(--space-6)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
        {navBtn('Previous months', () => setOffset((o) => Math.max(0, o - 1)), offset === 0, 'chevron-left')}
        <div style={{ font: 'var(--text-caption)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          {status === 'loading' ? 'Loading live availability…' : status === 'error' ? 'Live availability unavailable' : `Live availability${fetchedAt ? ` · updated ${Math.max(0, Math.round((Date.now() / 1000 - fetchedAt) / 60))} min ago` : ''}`}
        </div>
        {navBtn('Next months', () => setOffset((o) => o + 1), false, 'chevron-right')}
      </div>
      <div className="yh-months" style={{ display: 'flex', gap: 'var(--space-6)' }}>
        <MonthGrid year={a.getFullYear()} month={a.getMonth()} today={today} ranges={ranges} start={start} end={end} onPick={onPick} />
        <MonthGrid year={b.getFullYear()} month={b.getMonth()} today={today} ranges={ranges} start={start} end={end} onPick={onPick} />
      </div>
      <div style={{ display: 'flex', gap: 20, marginTop: 'var(--space-4)', font: 'var(--text-caption)', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: 'var(--noble-yellow)', display: 'inline-block' }} />Your dates</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, background: 'var(--surface-sunken)', border: '1px solid var(--border-default)', display: 'inline-block' }} />Booked</span>
        {status === 'error' && <span>We couldn’t load live dates — enquire and we’ll confirm.</span>}
      </div>
    </div>
  );
}

function BookingCard({ p, start, end, setStart, setEnd, guests, setGuests, status, ranges, navigate }) {
  const today = toKey(new Date());
  const nights = start && end ? nightsBetween(start, end) : 0;
  const conflict = start && end && nights > 0 && rangeHasBooking(start, end, ranges);
  const ready = nights > 0 && !conflict;

  const [who, setWho] = React.useState({ firstName: '', lastName: '', email: '', phone: '', message: '', website: '' });
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState('');
  const upd = (k) => (e) => setWho((w) => ({ ...w, [k]: e.target.value }));

  const field = { width: '100%', padding: '11px 12px', border: '1px solid var(--border-default)', font: 'var(--text-body-sm)', background: 'var(--surface-card)', color: 'var(--text-primary)', borderRadius: 0, boxSizing: 'border-box' };
  const label = { font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: 5 };
  const cta = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '15px 18px', background: 'var(--noble-yellow)', color: 'var(--charcoal-black)', font: 'var(--text-body-sm)', fontWeight: 700, letterSpacing: 'var(--letter-spacing-button)', textTransform: 'uppercase', border: 0, width: '100%', cursor: 'pointer' };

  let note = null;
  if (conflict) note = 'Sorry — those dates include a booked night. Try a different range.';
  else if (start && end && nights < 1) note = 'Check-out must be after check-in.';

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!ready) { setError('Please choose available check-in and check-out dates.'); return; }
    if (!who.firstName.trim() || !window.YH_isEmail(who.email)) { setError('Please add your name and a valid email address.'); return; }
    setSending(true);
    try {
      await window.YH_submitEnquiry({
        type: 'stay', propertyName: p.name, propertySlug: p.slug,
        checkIn: start, checkOut: end, nights, guests,
        ...who,
      });
      setSent(true);
    } catch (err) {
      setError(err.message);
    }
    setSending(false);
  };

  const head = (
    <div style={{ background: 'var(--charcoal-black)', color: 'var(--text-inverse)', padding: '22px 26px' }}>
      <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--noble-yellow)' }}>Enquire to stay</div>
      <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-muted)', marginTop: 8 }}>Rates vary by season. We'll confirm yours by email.</div>
    </div>
  );

  if (sent) {
    return (
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-lifted)' }}>
        {head}
        <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.15 }}>Thank you, {who.firstName.trim()}.</div>
          <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
            We've received your enquiry for {p.name}, {fmtShort(start)} → {fmtShort(end)} ({nights} night{nights > 1 ? 's' : ''}, {guests} guest{guests > 1 ? 's' : ''}).
            We'll email the details to <strong>{who.email.trim()}</strong> so you can confirm your booking.
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('stay'); }} style={{ font: 'var(--text-caption)', color: 'var(--text-muted)', textDecoration: 'underline' }}>Explore more stays</a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate style={{ background: 'var(--surface-card)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-lifted)' }}>
      {head}
      <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <label style={label}>Check in</label>
            <input type="date" min={today} value={start} onChange={(e) => { setStart(e.target.value); if (end && e.target.value >= end) setEnd(''); }} style={field} />
          </div>
          <div>
            <label style={label}>Check out</label>
            <input type="date" min={start || today} value={end} onChange={(e) => setEnd(e.target.value)} style={field} />
          </div>
        </div>
        <div>
          <label style={label}>Guests</label>
          <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} style={field}>
            {Array.from({ length: p.guests }, (_, i) => <option key={i} value={i + 1}>{i + 1} guest{i ? 's' : ''}</option>)}
          </select>
          <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)', marginTop: 5 }}>{p.occupancy}</div>
        </div>

        {note && (
          <div style={{ padding: '10px 12px', background: 'rgba(176,58,46,0.08)', borderLeft: '3px solid #b03a2e', font: 'var(--text-body-sm)', color: '#7d2a21' }}>{note}</div>
        )}
        {ready && (
          <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>{fmtShort(start)} → {fmtShort(end)} · {nights} night{nights > 1 ? 's' : ''} · available ✓</div>
        )}

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <input placeholder="First name" autoComplete="given-name" value={who.firstName} onChange={upd('firstName')} style={field} />
            <input placeholder="Last name" autoComplete="family-name" value={who.lastName} onChange={upd('lastName')} style={field} />
          </div>
          <input type="email" placeholder="Email address" autoComplete="email" value={who.email} onChange={upd('email')} style={field} />
          <input type="tel" placeholder="Phone number" autoComplete="tel" value={who.phone} onChange={upd('phone')} style={field} />
          {/* honeypot: hidden from people, tempting to bots */}
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={who.website} onChange={upd('website')} style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
        </div>

        {error && (
          <div style={{ padding: '10px 12px', background: 'rgba(176,58,46,0.08)', borderLeft: '3px solid #b03a2e', font: 'var(--text-body-sm)', color: '#7d2a21' }}>
            {error} <a href={`mailto:${window.YH_ENQUIRY_EMAIL}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{window.YH_ENQUIRY_EMAIL}</a>
          </div>
        )}

        <button type="submit" disabled={sending} style={{ ...cta, opacity: sending ? 0.6 : 1 }}>
          {sending ? 'Sending…' : 'Send enquiry'}
        </button>

        <ul style={{ listStyle: 'none', margin: 0, padding: '4px 0 0', display: 'flex', flexDirection: 'column', gap: 7 }}>
          {['No payment now — we email you the details to confirm', 'Better value when you book direct', p.beach].map((t) => (
            <li key={t} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'inline-flex', flexShrink: 0 }}><i data-lucide="check" style={{ width: 14, height: 14, color: 'var(--text-accent)' }} /></span>{t}
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}

/* Photo gallery: room filter chips, one large viewer, thumbnail strip.
   Portrait shots are letterboxed (contain) rather than cropped so nothing in
   a room photo gets cut off. Used inside the lightbox. */
function PropertyGallery({ photos, name, startAt = 0 }) {
  const rooms = ['All', ...[...new Set(photos.map((p) => p.room))]];
  const [room, setRoom] = React.useState('All');
  const [idx, setIdx] = React.useState(startAt);
  const list = room === 'All' ? photos : photos.filter((p) => p.room === room);
  const at = Math.min(idx, list.length - 1);
  const current = list[at];
  const go = (d) => setIdx((i) => (i + d + list.length) % list.length);
  const pickRoom = (r) => { setRoom(r); setIdx(0); };

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const arrow = (side, d, icon) => (
    <button
      onClick={() => go(d)}
      aria-label={d > 0 ? 'Next photo' : 'Previous photo'}
      style={{
        position: 'absolute', top: '50%', [side]: 16, transform: 'translateY(-50%)',
        width: 44, height: 44, borderRadius: '50%', border: 'none', cursor: 'pointer',
        background: 'rgba(245,244,240,0.92)', color: 'var(--charcoal-black)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <i data-lucide={icon} style={{ width: 20, height: 20 }} />
    </button>
  );

  return (
    <>
      {rooms.length > 2 && (
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', marginBottom: 16, flexShrink: 0 }}>
          {rooms.map((r) => (
            <span key={r} onClick={() => pickRoom(r)} style={{
              font: 'var(--text-body-sm)', cursor: 'pointer', paddingBottom: 4,
              color: r === room ? 'var(--text-primary)' : 'var(--text-secondary)',
              borderBottom: r === room ? '1px solid var(--noble-yellow)' : '1px solid transparent',
            }}>{r}</span>
          ))}
        </div>
      )}
      <div style={{ position: 'relative', flex: 1, minHeight: 0, background: 'var(--surface-sunken)' }}>
        <img src={current.src} alt={`${name} — ${current.room}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} />
        {list.length > 1 && arrow('left', -1, 'chevron-left')}
        {list.length > 1 && arrow('right', 1, 'chevron-right')}
        <div style={{ position: 'absolute', left: 16, bottom: 14, padding: '4px 10px', background: 'rgba(13,13,13,0.6)', color: 'var(--text-inverse)', font: 'var(--text-caption)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {current.room} · {at + 1} / {list.length}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 12, overflowX: 'auto', flexShrink: 0, paddingBottom: 4 }}>
        {list.map((p, i) => (
          <img key={p.src} src={p.src} alt="" onClick={() => setIdx(i)} style={{
            height: 56, width: 84, objectFit: 'cover', flexShrink: 0, cursor: 'pointer',
            opacity: i === at ? 1 : 0.55, outline: i === at ? '2px solid var(--noble-yellow)' : 'none', outlineOffset: -2,
          }} />
        ))}
      </div>
    </>
  );
}

function Lightbox({ p, startAt, onClose }) {
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, []);
  return ReactDOM.createPortal(
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(13,13,13,0.9)', display: 'flex', padding: 'clamp(16px, 3vw, 40px)' }}>
      <div onClick={(e) => e.stopPropagation()} style={{ flex: 1, minWidth: 0, background: 'var(--surface-page)', padding: 24, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexShrink: 0 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 24 }}>{p.name} <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>· {p.photos.length} photos</span></div>
          <button onClick={onClose} aria-label="Close gallery" style={{ background: 'none', border: 'none', cursor: 'pointer', width: 36, height: 36, color: 'var(--text-primary)' }}>
            <i data-lucide="x" style={{ width: 22, height: 22 }} />
          </button>
        </div>
        <PropertyGallery photos={p.photos} name={p.name} startAt={startAt} />
      </div>
    </div>,
    document.body
  );
}

function SectionTitle({ eyebrow, children }) {
  const { Eyebrow } = window.YourHostDesignSystem_75d3b7;
  return (
    <div style={{ marginBottom: 'var(--space-5)' }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '10px 0 0', lineHeight: 1.15 }}>{children}</h2>
    </div>
  );
}

function PropertyPage({ property, navigate }) {
  const { Footer, NavBar } = window.YourHostDesignSystem_75d3b7;
  const p = property || window.YH_PROPERTIES.find((x) => x.slug === 'hush');
  const others = window.YH_PROPERTIES.filter((x) => x.slug !== p.slug);

  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [guests, setGuests] = React.useState(2);
  const [lightbox, setLightbox] = React.useState(null); // null | index into p.photos
  const [showAllAmenities, setShowAllAmenities] = React.useState(false);
  const [pastHero, setPastHero] = React.useState(false);
  const { status, ranges, fetchedAt } = useAvailability(p.slug);

  /* Lucide swaps <i> for <svg> once per App render; this page re-renders on
     its own state (dates, lightbox, sticky bar), so re-run it each time. */
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
  React.useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pick = (k) => {
    if (!start || (start && end)) { setStart(k); setEnd(''); return; }
    if (k <= start) { setStart(k); return; }
    if (rangeHasBooking(start, k, ranges)) { setStart(k); setEnd(''); return; }
    setEnd(k);
  };

  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
  };

  const type = (p.bedrooms || 1) <= 1 ? 'Studio Apartment' : `${p.bedrooms} Bedroom ${p.slug === 'manhattan' ? 'Apartment' : 'Home'}`;

  // one photo per room (so the mosaic shows variety), falling back to the first few
  const roomsSeen = new Set();
  const mosaic = [];
  p.photos.forEach((ph, i) => { if (!roomsSeen.has(ph.room) && mosaic.length < 5) { roomsSeen.add(ph.room); mosaic.push(i); } });
  for (let i = 0; mosaic.length < 5 && i < p.photos.length; i++) if (!mosaic.includes(i)) mosaic.push(i);

  const stats = [
    { n: p.guests, label: 'Guests' },
    { n: p.bedrooms, label: p.bedrooms > 1 ? 'Bedrooms' : 'Bedroom' },
    { n: p.bathrooms, label: p.bathrooms > 1 ? 'Bathrooms' : 'Bathroom' },
    { n: p.beachShort, label: p.beachLabel },
  ];

  const sleeping = p.amenities
    .filter((g) => /bedroom/i.test(g.title))
    .map((g) => ({ title: g.title, bed: g.items[0] }));

  const amenityGroups = showAllAmenities ? p.amenities : p.amenities.slice(0, 6);

  const goDates = (e) => { e.preventDefault(); document.getElementById('dates').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const yellowBtn = { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 22px', background: 'var(--noble-yellow)', color: 'var(--charcoal-black)', font: 'var(--text-body-sm)', fontWeight: 700, letterSpacing: 'var(--letter-spacing-button)', textTransform: 'uppercase', border: 'none', cursor: 'pointer' };

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* Sticky mini-bar once the hero is behind you */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60, background: 'var(--charcoal-black)', color: 'var(--text-inverse)',
        padding: '12px var(--container-pad)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
        transform: pastHero ? 'translateY(0)' : 'translateY(-100%)', transition: 'transform 0.3s ease',
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('stay'); }} aria-label="Back to all stays" style={{ color: 'var(--text-inverse-muted)', display: 'inline-flex', alignSelf: 'center' }}>
            <i data-lucide="chevron-left" style={{ width: 18, height: 18 }} />
          </a>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>{p.name}</span>
        </div>
        <a href="#dates" onClick={goDates} style={{ ...yellowBtn, padding: '10px 18px' }}>Check availability</a>
      </div>

      {/* Hero */}
      <div style={{ position: 'relative', minHeight: 'min(92vh, 860px)', display: 'flex', flexDirection: 'column' }}>
        <img src={p.hero} alt={p.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(13,13,13,0.88) 0%, rgba(13,13,13,0.15) 55%, rgba(13,13,13,0.35) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <NavBar solid={false} active="Stay" onNavigate={nav} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 var(--container-pad) 110px' }}>
          <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--noble-yellow)', marginBottom: 14 }}>
            {p.location}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 8vw, 112px)', lineHeight: 0.95, color: 'var(--text-inverse)', margin: 0, maxWidth: 1000 }}>
            {p.name}<span style={{ color: 'var(--noble-yellow)' }}>.</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap', marginTop: 22 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 24, color: 'var(--text-inverse)' }}>{p.tagline}</div>
            <a href="#dates" onClick={goDates} style={yellowBtn}>
              Check availability <i data-lucide="arrow-right" style={{ width: 16, height: 16 }} />
            </a>
          </div>
        </div>
      </div>

      {/* Overlapping stat strip */}
      <div style={{ padding: '0 var(--container-pad)', marginTop: -62, position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', background: 'var(--surface-card)', boxShadow: 'var(--shadow-lifted)' }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ padding: '26px 28px', borderLeft: i ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 42, lineHeight: 1 }}>{s.n}</div>
              <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 8 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Photo mosaic */}
      <div id="photos" style={{ padding: 'var(--space-8) var(--container-pad) 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '240px 240px', gap: 10 }}>
          {mosaic.map((photoIdx, n) => {
            const ph = p.photos[photoIdx];
            const last = n === mosaic.length - 1;
            return (
              <div
                key={ph.src}
                onClick={() => setLightbox(photoIdx)}
                style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', gridRow: n === 0 ? 'span 2' : 'auto', background: 'var(--surface-sunken)' }}
              >
                <img src={ph.src} alt={`${p.name} — ${ph.room}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                  onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.04)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; }} />
                <div style={{ position: 'absolute', left: 12, bottom: 10, padding: '3px 9px', background: 'rgba(13,13,13,0.6)', color: 'var(--text-inverse)', font: 'var(--text-caption)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>{ph.room}</div>
                {last && (
                  <div style={{ position: 'absolute', right: 12, bottom: 10, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px', background: 'var(--surface-card)', font: 'var(--text-caption)', fontWeight: 700 }}>
                    <i data-lucide="images" style={{ width: 14, height: 14 }} /> All {p.photos.length} photos
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content + sticky booking card */}
      <div style={{ padding: 'var(--space-9) var(--container-pad) var(--space-9)', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: 'var(--space-9)', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-9)', minWidth: 0 }}>
          {/* Story */}
          <section id="stay">
            <SectionTitle eyebrow={type}>{p.headline}</SectionTitle>
            {p.intro.map((t) => (
              <p key={t} style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', maxWidth: 680 }}>{t}</p>
            ))}
            <div style={{ marginTop: 'var(--space-6)', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--surface-sunken)' }}>
              <div style={{ padding: 'var(--space-6)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 10 }}>{p.feature.title}</div>
                <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{p.feature.text}</p>
              </div>
              <div style={{ position: 'relative', minHeight: 220 }}>
                <img src={p.story} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </section>

          {/* At a glance */}
          <section>
            <SectionTitle eyebrow="At a glance">What makes {p.name} special.</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {p.keyFeatures.map((f) => (
                <div key={f} style={{ border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <i data-lucide={featureIcon(f)} style={{ width: 24, height: 24, color: 'var(--text-accent)' }} />
                  <div style={{ font: 'var(--text-body-sm)', fontWeight: 600 }}>{f}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Where you'll sleep */}
          {sleeping.length > 0 && (
            <section>
              <SectionTitle eyebrow="Rest easy">Where you’ll sleep.</SectionTitle>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(sleeping.length, 3)}, 1fr)`, gap: 12 }}>
                {sleeping.map((s) => (
                  <div key={s.title} style={{ background: 'var(--charcoal-black)', color: 'var(--text-inverse)', padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <i data-lucide="bed-double" style={{ width: 26, height: 26, color: 'var(--noble-yellow)' }} />
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, textTransform: 'capitalize' }}>{s.title}</div>
                    <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-muted)' }}>{s.bed}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* What's included */}
          <section>
            <SectionTitle eyebrow={p.highlightsTitle}>Everything included.</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 32px' }}>
              {p.highlights.map((h) => (
                <div key={h} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', font: 'var(--text-body-sm)' }}>
                  <span style={{ display: 'inline-flex', flexShrink: 0, marginTop: 3 }}><i data-lucide="check" style={{ width: 15, height: 15, color: 'var(--text-accent)' }} /></span>{h}
                </div>
              ))}
            </div>
          </section>

          {/* Dates */}
          <section id="dates" style={{ scrollMarginTop: 90 }}>
            <SectionTitle eyebrow="Availability">Pick your dates.</SectionTitle>
            <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', maxWidth: 560 }}>
              Straight from our live booking calendar. Choose your check-in, then your check-out — then send your enquiry and we'll confirm the rate by email.
            </p>
            <AvailabilityCalendar status={status} ranges={ranges} fetchedAt={fetchedAt} start={start} end={end} onPick={pick} />
          </section>

          {/* Amenities */}
          <section id="amenities">
            <SectionTitle eyebrow="Amenities">Thoughtfully equipped.</SectionTitle>
            <div style={{ columnCount: 3, columnGap: 'var(--space-6)' }}>
              {amenityGroups.map((g) => (
                <div key={g.title} style={{ breakInside: 'avoid', marginBottom: 'var(--space-5)' }}>
                  <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-accent)', marginBottom: 8 }}>{g.title}</div>
                  <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {g.items.map((it) => <li key={it} style={{ font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            {p.amenities.length > 6 && (
              <button onClick={() => setShowAllAmenities((v) => !v)} style={{ marginTop: 8, padding: '12px 20px', background: 'transparent', border: '1px solid var(--border-default)', font: 'var(--text-body-sm)', fontWeight: 600, cursor: 'pointer' }}>
                {showAllAmenities ? 'Show fewer amenities' : `Show all ${p.amenities.length} amenity groups`}
              </button>
            )}
          </section>

          {/* Neighbourhood */}
          <section id="area">
            <SectionTitle eyebrow="The neighbourhood">{p.beach}.</SectionTitle>
            <div style={{ position: 'relative', aspectRatio: '16/8', overflow: 'hidden', marginBottom: 'var(--space-5)' }}>
              <img src={p.neighbourhood} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: 680, marginBottom: 'var(--space-4)' }}>{p.explore}</p>
            <div style={{ display: 'flex', gap: '8px 28px', flexWrap: 'wrap' }}>
              {p.nearby.map((n) => (
                <span key={n} style={{ display: 'inline-flex', gap: 8, alignItems: 'center', font: 'var(--text-body-sm)' }}>
                  <i data-lucide="map-pin" style={{ width: 14, height: 14, color: 'var(--text-accent)' }} />{n}
                </span>
              ))}
            </div>
          </section>

          {/* Good to know */}
          <section>
            <SectionTitle eyebrow="Good to know">Before you book.</SectionTitle>
            <div style={{ border: '1px solid var(--border-default)', borderLeft: '4px solid var(--noble-yellow)', padding: 'var(--space-5) var(--space-6)', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {p.goodToKnow.map((t) => (
                <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'inline-flex', flexShrink: 0, marginTop: 3 }}><i data-lucide="info" style={{ width: 14, height: 14, color: 'var(--text-accent)' }} /></span>{t}
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside style={{ position: 'sticky', top: 84 }}>
          <BookingCard p={p} start={start} end={end} setStart={setStart} setEnd={setEnd} guests={guests} setGuests={setGuests} status={status} ranges={ranges} navigate={navigate} />
        </aside>
      </div>

      {/* More stays */}
      <div style={{ background: 'var(--surface-sunken)', padding: 'var(--space-9) var(--container-pad)' }}>
        <SectionTitle eyebrow="More stays">Not quite right? Try these.</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--grid-gap)' }}>
          {others.map((o) => (
            <div key={o.slug} onClick={() => { navigate('property', o); }} style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', cursor: 'pointer' }}>
              <img src={o.image} alt={o.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(13,13,13,0.8) 0%, rgba(13,13,13,0) 60%)' }} />
              <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18, color: 'var(--text-inverse)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 28 }}>{o.name}</div>
                  <div style={{ font: 'var(--text-caption)', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-inverse-muted)' }}>{o.location} · sleeps {o.guests}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Closing CTA */}
      <div style={{ background: 'var(--charcoal-black)', padding: 'var(--space-9) var(--container-pad)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--text-inverse)', maxWidth: 640, marginBottom: 'var(--space-4)' }}>Ready for {p.name}?</div>
        <div style={{ font: 'var(--text-body)', color: 'var(--text-inverse-muted)', maxWidth: 520, marginBottom: 'var(--space-6)' }}>{p.closing}</div>
        <a href="#dates" onClick={goDates} style={yellowBtn}>Check availability <i data-lucide="arrow-right" style={{ width: 16, height: 16 }} /></a>
      </div>

      <Footer onNavigate={nav} />
      {lightbox !== null && <Lightbox p={p} startAt={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  );
}
window.PropertyPage = PropertyPage;
