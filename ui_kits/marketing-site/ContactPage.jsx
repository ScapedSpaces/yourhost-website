const fieldStyle = {
  width: '100%', padding: '13px 14px', border: '1px solid var(--border-default)',
  font: 'var(--text-body-sm)', background: 'var(--surface-card)', color: 'var(--text-primary)', outline: 'none',
};

function ContactPage({ navigate, intent }) {
  const { PageBanner, Footer, Eyebrow, Button } = window.YourHostDesignSystem_75d3b7;


  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
  };

  const [f, setF] = React.useState({ firstName: '', lastName: '', email: '', phone: '', interest: intent === 'host' ? 'Listing my home' : '', message: '', website: '' });
  const [sending, setSending] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState('');
  const upd = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!f.firstName.trim() || !window.YH_isEmail(f.email)) { setError('Please add your name and a valid email address.'); return; }
    setSending(true);
    try { await window.YH_submitEnquiry({ type: 'contact', ...f }); setSent(true); }
    catch (err) { setError(err.message); }
    setSending(false);
  };

  const reach = [
    { icon: 'mail', label: 'Email', value: 'hello@yourhost.co.za' },
    { icon: 'phone', label: 'WhatsApp', value: '+27 82 614 5838' },
    { icon: 'map-pin', label: 'Office', value: 'Cape Town, South Africa', sub: 'By appointment only' },
  ];

  const audiences = [
    { icon: 'home', title: 'For Homeowners', description: 'Discover how we can help you maximise your property’s potential while we take care of every detail.', cta: 'Learn more', to: 'host' },
    { icon: 'calendar', title: 'For Guests', description: 'Find your perfect stay in our collection of exceptional homes across Cape Town and beyond.', cta: 'Explore stays', to: 'stay' },
    { icon: 'handshake', title: 'For Partners', description: 'Interested in partnering with Your Host? Let’s build something exceptional together.', cta: 'Partner with us', to: 'host' },
  ];

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      <PageBanner
        image="../../assets/properties/shades-of-green/hero.jpg"
        active="Enquire"
        onNavigate={nav}
        eyebrow="Get in touch"
        title="Let's create exceptional experiences together."
        subtitle="Whether you're a homeowner, future guest or partner, we'd love to hear from you."
      />

      {/* Form + reach */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'var(--space-9)' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 'var(--space-5)' }}>Send us a message.</h2>
            {sent ? (
              <div style={{ border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: 'var(--space-6)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 10 }}>Thank you, {f.firstName.trim()}.</div>
                <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)' }}>We've received your message and will reply to {f.email.trim()} within 24 hours.</p>
              </div>
            ) : (
            <form onSubmit={submit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                <input placeholder="First name" autoComplete="given-name" value={f.firstName} onChange={upd('firstName')} style={fieldStyle} />
                <input placeholder="Last name" autoComplete="family-name" value={f.lastName} onChange={upd('lastName')} style={fieldStyle} />
              </div>
              <input type="email" placeholder="Email address" autoComplete="email" value={f.email} onChange={upd('email')} style={fieldStyle} />
              <input type="tel" placeholder="Phone number" autoComplete="tel" value={f.phone} onChange={upd('phone')} style={fieldStyle} />
              <select style={fieldStyle} value={f.interest} onChange={upd('interest')}>
                <option value="" disabled>I'm interested in</option>
                <option>Booking a stay</option>
                <option>Listing my home</option>
                <option>Partnership</option>
              </select>
              <textarea placeholder="How can we help?" rows={3} value={f.message} onChange={upd('message')} style={{ ...fieldStyle, resize: 'vertical' }} />
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={upd('website')} style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
              {error && (
                <div style={{ padding: '10px 12px', background: 'rgba(176,58,46,0.08)', borderLeft: '3px solid #b03a2e', font: 'var(--text-body-sm)', color: '#7d2a21' }}>
                  {error} <a href={`mailto:${window.YH_ENQUIRY_EMAIL}`} style={{ color: 'inherit', textDecoration: 'underline' }}>{window.YH_ENQUIRY_EMAIL}</a>
                </div>
              )}
              <div><Button variant="dark" icon="arrow-right" onClick={submit} disabled={sending}>{sending ? 'Sending…' : 'Send message'}</Button></div>
              <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>We aim to respond within 24 hours.</div>
            </form>
            )}
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 'var(--space-5)' }}>Other ways to reach us.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {reach.map((r) => (
                <div key={r.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <i data-lucide={r.icon} style={{ width: 18, height: 18, color: 'var(--text-primary)', marginTop: 2 }} />
                  <div>
                    <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{r.label}</div>
                    <div style={{ font: 'var(--text-body)', marginTop: 2 }}>{r.value}</div>
                    {r.sub && <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>{r.sub}</div>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'var(--space-6)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-subtle)', font: 'var(--text-caption)', color: 'var(--text-accent)' }}>
              ✶ Guided by the North Star.<br />A Noble Constellation Company.
            </div>
          </div>
        </div>
      </div>

      {/* Promise split */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/site/promise.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ minHeight: 0, background: 'var(--surface-sunken)', padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>Our promise</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '18px 0 var(--space-5)', maxWidth: 360 }}>Thoughtfully managed. Beautifully experienced.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: 360, marginBottom: 'var(--space-6)' }}>
            We care for exceptional homes as if they were our own. Our focus is simple: happy guests, protected homes and better returns for our homeowners.
          </p>
          <Button variant="outline" icon="arrow-right" onClick={() => navigate('host')}>Learn more about our approach</Button>
        </div>
      </div>

      {/* Audience row */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ maxWidth: 640, marginBottom: 'var(--space-8)' }}>
          <Eyebrow>Who We Help</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: '14px 0 0' }}>Wherever you fit in, we'd love to talk.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40 }}>
          {audiences.map((a) => (
            <div key={a.title}>
              <i data-lucide={a.icon} style={{ width: 22, height: 22, color: 'var(--text-primary)' }} />
              <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', margin: '10px 0 6px' }}>{a.title}</div>
              <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginBottom: 10 }}>{a.description}</p>
              <a
                href={a.href || '#'}
                onClick={a.href ? undefined : (e) => { e.preventDefault(); navigate(a.to); }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--text-accent)' }}
              >
                {a.cta} <i data-lucide="arrow-right" style={{ width: 13, height: 13 }} />
              </a>
            </div>
          ))}
        </div>
      </div>

      <Footer onNavigate={nav} />
    </div>
  );
}
window.ContactPage = ContactPage;
