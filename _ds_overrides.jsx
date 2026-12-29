/* Post-bundle overrides — patches window.YourHostDesignSystem_75d3b7 with a
   real image Logo (replacing the live-type reconstruction now that actual
   logo files exist), an updated NavBar (6 links + Enquire CTA) and Footer
   (social icon row), without needing to hand-edit the compiled _ds_bundle.js.
   Must load after _ds_bundle.js and before any page script that renders.

   Paths below (../../assets/logo/...) are relative to the *.html document
   that loads this script, not to this file — every current caller (guest
   site, host site, booking flow, property page nav) lives two levels under
   the your-host/ root, so the same relative path resolves correctly from
   all of them. If a future page is added at a different depth, this will
   need a matching adjustment. */
(() => {
  const ns = window.YourHostDesignSystem_75d3b7;

  /* Real logo files (supplied by the brand team, cropped tight to content —
     see assets/logo/*-source.png for the uncropped originals). The wordmark
     art already includes the ✶ North Star mark, so there's no separate
     "northStar" toggle to render on top of it anymore. */
  function Logo({ tone = 'dark', size = 28, showDescriptor = false }) {
    const src = tone === 'light' ? '../../assets/logo/logo-light.png' : '../../assets/logo/logo-dark.png';
    const imgRef = React.useRef(null);
    const textRef = React.useRef(null);
    const baseFontSize = Math.max(9, size * 0.2);
    const [fontSize, setFontSize] = React.useState(baseFontSize);

    /* Text width scales ~linearly with font-size, so one measure-and-correct
       pass after mount is enough to stretch/shrink "Boutique Hospitality"
       to exactly the logo's rendered width (star to dot), keeping normal
       word spacing instead of justifying the gap between the two words. */
    React.useLayoutEffect(() => {
      if (!showDescriptor || !imgRef.current || !textRef.current) return;
      const imgWidth = imgRef.current.offsetWidth;
      const textWidth = textRef.current.offsetWidth;
      if (imgWidth && textWidth) setFontSize(baseFontSize * (imgWidth / textWidth));
    }, [showDescriptor, size]);

    return (
      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <img ref={imgRef} src={src} alt="your host." style={{ height: size, width: 'auto', display: 'block', flexShrink: 0 }} />
        {showDescriptor && (
          <span
            ref={textRef}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              color: 'var(--noble-yellow)',
            }}
          >
            Boutique Hospitality
          </span>
        )}
      </div>
    );
  }
  ns.Logo = Logo;

  const { IconButton } = ns;

  /* Real social channels. Lucide dropped brand/logo icons a while back, so
     Facebook/Instagram/LinkedIn are hand-drawn inline (same 24x24 stroke
     style as the rest of the icon set, sourced from the pre-brand-removal
     Feather/Lucide icon shapes so they still match visually). WhatsApp has
     no equivalent in that set, so it borrows the generic message-circle
     glyph — a working wa.me link matters more here than a pixel-exact mark. */
  const SOCIAL_LINKS = [
    {
      label: 'Facebook',
      href: '#',
      svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    },
    {
      label: 'Instagram',
      href: '#',
      svg: (
        <>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </>
      ),
    },
    {
      label: 'LinkedIn',
      href: '#',
      svg: (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </>
      ),
    },
    {
      label: 'WhatsApp: +27 (0)82 614 5838',
      href: 'https://wa.me/27826145838',
      svg: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
    },
    {
      label: 'Email: hello@yourhost.co.za',
      href: 'mailto:hello@yourhost.co.za',
      svg: (
        <>
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </>
      ),
    },
  ];

  function SocialIcons({ size = 17, color = 'var(--text-inverse-muted)', gap = 14 }) {
    return (
      <div style={{ display: 'flex', gap, alignItems: 'center' }}>
        {SOCIAL_LINKS.filter((s) => s.href !== '#').map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            title={s.label}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            style={{ color, display: 'inline-flex' }}
          >
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {s.svg}
            </svg>
          </a>
        ))}
      </div>
    );
  }

  /* Full-height black drawer that slides in from the right. One site, one
     menu: the main pages first (including Host with us), then the guest and
     host FAQ's / T&C's — which stay separate because the questions and terms
     genuinely differ — then socials.

     Rendered via a portal straight onto <body> — every page wraps its
     NavBar in a `position: relative; z-index: 1` box that sits alongside an
     equally z-indexed hero-content box later in the DOM, so a menu nested
     inside NavBar's own stacking context would paint *under* that hero text
     instead of over it. Portaling escapes that entirely.

     Stays mounted at all times (rather than returning null while closed) so
     the open/close transform transition has a "from" state to animate —
     visibility when closed comes from being translated off-screen and
     pointer-events: none, not from unmounting. */
  function NavMenu({ open, onClose, onNavigate }) {
    const main = ['Home', 'Stay', 'Journal', 'About', 'Host with us', 'Enquire'];
    /* FAQ and T&C links go back in here once those pages exist. */
    const info = [];

    return ReactDOM.createPortal(
      <>
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(13,13,13,0.5)', zIndex: 100,
            opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
            transition: 'opacity 0.35s ease',
          }}
        />
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: 'min(440px, 100vw)',
            background: 'var(--charcoal-black)',
            zIndex: 101,
            display: 'flex',
            flexDirection: 'column',
            padding: '0 var(--container-pad) var(--space-7)',
            overflowY: 'auto',
            transform: open ? 'translateX(0)' : 'translateX(100%)',
            pointerEvents: open ? 'auto' : 'none',
            transition: 'transform 0.35s ease',
          }}
        >
          {/* Close button sits in the same 36x36 box, at the same nav padding,
              as the hamburger IconButton it replaces — so it lands in exactly
              the same on-screen spot. */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px 0' }}>
            <button
              onClick={onClose}
              aria-label="Close menu"
              style={{
                width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-inverse)',
              }}
            >
              <i data-lucide="x" style={{ width: 20, height: 20 }} />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {main.map((label) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => { e.preventDefault(); onClose(); if (onNavigate) onNavigate(label); }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: '0.03em',
                    textTransform: 'uppercase',
                    color: label === 'Host with us' ? 'var(--noble-yellow)' : 'var(--text-inverse)',
                  }}
                >
                  {label}
                </a>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-inverse)', margin: 'var(--space-6) 0' }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {info.map((g) => (
                <div key={g.title}>
                  <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-inverse-muted)', marginBottom: 12 }}>
                    {g.title}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {g.links.map((l) => (
                      <a key={l} href="#" style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, letterSpacing: 'var(--letter-spacing-nav)', textTransform: 'uppercase', color: 'var(--text-inverse-muted)' }}>
                        {l}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: 'var(--space-6)' }}>
            <SocialIcons size={18} color="var(--text-inverse)" gap={16} />
            <div style={{ font: 'var(--text-caption)', color: 'var(--text-inverse-muted)', marginTop: 'var(--space-4)' }}>
              © {new Date().getFullYear()} your host. All rights reserved.
            </div>
          </div>
        </div>
      </>,
      document.body
    );
  }
  ns.NavMenu = NavMenu;

  /* One nav for the whole site. Guests get the primary path (Stay, plus a
     filled "Host with us" button, which is a page on this same site rather
     than a separate one). */
  function NavBar({ solid = false, active = 'Home', onNavigate }) {
    const links = ['Stay', 'Journal', 'About'];
    const tone = solid ? 'dark' : 'light';
    const [menuOpen, setMenuOpen] = React.useState(false);
    return (
      <div style={{ position: 'relative' }}>
        <nav
          className="yh-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px var(--container-pad)',
            background: solid ? 'var(--surface-page)' : 'transparent',
            borderBottom: solid ? '1px solid var(--border-subtle)' : 'none',
          }}
        >
          <a
            href="#"
            onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('Home'); } }}
            style={{ textDecoration: 'none' }}
          >
            <Logo tone={tone} size={30} showDescriptor />
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {links.map((l) => {
              const isActive = l === active;
              return (
                <a
                  key={l}
                  className="yh-navlink"
                  href="#"
                  onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(l); } }}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: 'var(--letter-spacing-nav)',
                    textTransform: 'uppercase',
                    color: isActive ? (solid ? 'var(--text-accent)' : 'var(--noble-yellow)') : solid ? 'var(--text-primary)' : 'var(--text-inverse)',
                    paddingBottom: 4,
                    borderBottom: isActive ? '1px solid var(--noble-yellow)' : '1px solid transparent',
                  }}
                >
                  {l}
                </a>
              );
            })}
            <a
              href="#"
              onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate('Host with us'); } }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 'var(--letter-spacing-button)',
                textTransform: 'uppercase',
                padding: '10px 18px',
                background: 'var(--noble-yellow)',
                border: '1px solid var(--noble-yellow)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--charcoal-black)',
              }}
            >
              Host with us
              <i data-lucide="arrow-right" style={{ width: 13, height: 13 }} />
            </a>
            <IconButton icon={menuOpen ? 'x' : 'menu'} label="Menu" tone={tone} onClick={() => setMenuOpen((o) => !o)} />
          </div>
        </nav>
        <NavMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={onNavigate} />
      </div>
    );
  }

  function Footer({ onNavigate }) {
    const cols = [
      { title: 'Company', links: [{ l: 'About us', to: 'About' }, { l: 'Our approach', to: 'Host with us' }] },
      { title: 'Host with us', links: [{ l: 'Why partner with us', to: 'Host with us' }, { l: 'Our services', to: 'Host with us' }, { l: 'Owner resources', to: 'Host with us' }] },
      { title: 'Information', links: [{ l: 'Guest guides', to: 'Journal' }, { l: 'Contact us', to: 'Enquire' }] },
    ];
    return (
      <footer style={{ background: 'var(--charcoal-black)', color: 'var(--text-inverse)', padding: 'var(--space-9) var(--container-pad) var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 48, marginBottom: 'var(--space-8)' }}>
          <div style={{ maxWidth: 320 }}>
            <Logo tone="light" size={30} showDescriptor />
            <p style={{ marginTop: 'var(--space-4)', font: 'var(--text-body-sm)', color: 'var(--text-inverse-muted)' }}>
              For exceptional homes and unforgettable stays.
            </p>
            <div style={{ marginTop: 'var(--space-5)' }}>
              <SocialIcons size={17} color="var(--text-inverse-muted)" gap={14} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
            {cols.map((c) => (
              <div key={c.title}>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--noble-yellow)', marginBottom: 14 }}>
                  {c.title}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {c.links.map((k) => (
                    <a
                      key={k.l}
                      href="#"
                      onClick={k.to && onNavigate ? (e) => { e.preventDefault(); onNavigate(k.to); } : undefined}
                      style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-muted)' }}
                    >
                      {k.l}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border-inverse)', paddingTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, font: 'var(--text-caption)', color: 'var(--text-inverse-muted)' }}>
          <span>© {new Date().getFullYear()} your host. All rights reserved.</span>
          <span style={{ color: 'var(--noble-yellow)' }}>✶ Guided by the North Star. A Noble Constellation Company.</span>
        </div>
      </footer>
    );
  }

  /* Banner used by every inner page: full-bleed photo, the shared NavBar on
     top, and the page title overlaid bottom-left. Keeps all pages feeling like
     one site. `height` lets a page ask for a shorter/taller band. */
  function PageBanner({ image, active, onNavigate, eyebrow, title, subtitle, position = 'center', children }) {
    return (
      <div style={{ position: 'relative', minHeight: 'min(72vh, 640px)', display: 'flex', flexDirection: 'column' }}>
        <img src={image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: position }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(13,13,13,0.82) 0%, rgba(13,13,13,0.25) 55%, rgba(13,13,13,0.6) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <NavBar solid={false} active={active} onNavigate={onNavigate} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 var(--container-pad) var(--space-8)' }}>
          {eyebrow && <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--noble-yellow)', marginBottom: 14 }}>{eyebrow}</div>}
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 80px)', lineHeight: 1.04, color: 'var(--text-inverse)', margin: 0, maxWidth: 900 }}>{title}</h1>
          {subtitle && <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-inverse-muted)', maxWidth: 560, margin: 'var(--space-4) 0 0' }}>{subtitle}</p>}
          {children}
        </div>
      </div>
    );
  }

  ns.NavBar = NavBar;
  ns.Footer = Footer;
  ns.PageBanner = PageBanner;
})();
