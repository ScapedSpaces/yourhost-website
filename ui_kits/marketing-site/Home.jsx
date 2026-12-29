function Home({ navigate }) {
  const { NavBar, Footer, Button, Eyebrow, FeatureItem } = window.YourHostDesignSystem_75d3b7;

  const homes = window.YH_PROPERTIES;

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* Hero */}
      <div className="page-section hero" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <img
          src="../../assets/site/hero-home.jpg"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,13,13,0.78) 0%, rgba(13,13,13,0.35) 55%, rgba(13,13,13,0.15) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <NavBar active="Home" onNavigate={(l) => {
            if (l === 'Home') navigate('home');
            if (l === 'Stay') navigate('stay');
            if (l === 'Journal') navigate('journal');
            if (l === 'About') navigate('about');
            if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
          }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 var(--container-pad)', maxWidth: 620 }}>
          <h1 style={{ font: 'var(--text-display-lg)', color: 'var(--text-inverse)', margin: '0 0 20px', fontFamily: 'var(--font-display)' }}>
            For exceptional homes and unforgettable stays.
          </h1>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-inverse-muted)', maxWidth: 440, marginBottom: 'var(--space-6)' }}>
            A curated collection of boutique homes across Cape Town. Book direct for better value, always.
          </p>
          <Button variant="outline-inverse" icon="arrow-right" onClick={() => navigate('stay')}>Explore Stays</Button>
        </div>
      </div>

      {/* Feature row */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ maxWidth: 640, marginBottom: 'var(--space-8)' }}>
          <Eyebrow>Why your host.</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: '14px 0 0' }}>The difference is in the details.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-7)' }}>
          <FeatureItem icon="home" title="Boutique Approach" description="Only a select number of homes under our care to ensure personalised attention." />
          <FeatureItem icon="sparkles" title="Exceptional Standards" description="Thoughtful systems, impeccable cleaning and unforgettable guest experiences." />
          <FeatureItem icon="bar-chart-2" title="Maximised Returns" description="Smart pricing, marketing and optimisation to deliver stronger performance." />
          <FeatureItem icon="heart" title="Complete Care" description="From guest communication to maintenance and everything in between." />
        </div>
      </div>

      {/* Curated stays */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--space-7)' }}>
          <div>
            <Eyebrow>Curated Stays</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: '14px 0 0' }}>Spaces we're proud to host.</h2>
          </div>
          <Button variant="ghost" icon="arrow-right" onClick={() => navigate('stay')}>View all properties</Button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--grid-gap)' }}>
          {homes.map((h) => (
            <div key={h.name}>
              <div style={{ aspectRatio: '5/4', overflow: 'hidden', cursor: 'pointer' }} onClick={() => navigate('property', h)}>
                <img src={h.image} alt={h.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ paddingTop: 14 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22 }}>{h.name}</div>
                <div style={{ font: 'var(--text-caption)', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 4 }}>{h.location}</div>
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('property', h); }} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--text-primary)', marginTop: 10 }}>
                  View property <i data-lucide="arrow-right" style={{ width: 13, height: 13 }} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Philosophy / testimonial */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ minHeight: 0, background: 'var(--charcoal-black)', padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow tone="inverse">Our Philosophy</Eyebrow>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, color: 'var(--text-inverse)', margin: '18px 0 var(--space-6)', maxWidth: 460 }}>
            The attention to detail is what sets your host. apart. You feel it the moment you arrive.
          </div>
          <div style={{ width: 40, height: 1, background: 'var(--noble-yellow)', marginBottom: 'var(--space-4)' }} />
          <div style={{ font: 'var(--text-body-sm)', fontWeight: 600, color: 'var(--text-inverse)' }}>Sarah &amp; James</div>
          <div style={{ font: 'var(--text-caption)', color: 'var(--text-inverse-muted)' }}>Guests, stayed at Hush</div>
        </div>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/amenities/welcome-tray.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Journal preview */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/properties/shades-of-green/neighbourhood.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ minHeight: 0, padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>Journal</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '18px 0 var(--space-5)', maxWidth: 380 }}>
            Thoughts, guides and inspiration for your Cape Town stay.
          </h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: 380, marginBottom: 'var(--space-6)' }}>
            Explore our journal for local guides, things to do and the best of Blouberg and beyond.
          </p>
          <Button variant="ghost" icon="arrow-right" onClick={() => navigate('journal')}>Explore Journal</Button>
        </div>
      </div>

      {/* Hosting callout, the guest homepage's one nod to homeowners */}
      <div className="page-section" style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '0 var(--container-pad)', background: 'var(--noble-yellow)',
      }}>
        <Eyebrow>Host with us</Eyebrow>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, margin: '18px 0 var(--space-5)', maxWidth: 720 }}>
          We'll help you host it beautifully.
        </div>
        <p style={{ font: 'var(--text-body)', color: 'var(--ink-70)', maxWidth: 480, marginBottom: 'var(--space-6)' }}>
          Boutique management, thoughtful hosting and better returns — without the stress.
        </p>
        <Button variant="dark" icon="arrow-right" onClick={() => navigate('host')}>Learn About Hosting</Button>
      </div>

      <Footer onNavigate={(l) => {
        if (l === 'Home') navigate('home');
        if (l === 'Stay') navigate('stay');
        if (l === 'Journal') navigate('journal');
        if (l === 'About') navigate('about');
        if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
      }} />
    </div>
  );
}
window.Home = Home;
