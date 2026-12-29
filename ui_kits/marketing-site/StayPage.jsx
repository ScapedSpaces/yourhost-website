function FilterChip({ label }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: 'var(--text-body-sm)', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-default)', paddingBottom: 6 }}>
      {label}
      <i data-lucide="chevron-down" style={{ width: 14, height: 14, color: 'var(--text-muted)' }} />
    </div>
  );
}

function StayPage({ navigate }) {
  const { NavBar, Footer, Button, Eyebrow, FeatureItem } = window.YourHostDesignSystem_75d3b7;


  const listings = window.YH_PROPERTIES;

  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
  };

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* Hero */}
      <div className="page-section hero" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <img src="../../assets/site/hero-stay.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,13,13,0.8) 0%, rgba(13,13,13,0.3) 60%, rgba(13,13,13,0.1) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <NavBar solid={false} active="Stay" onNavigate={nav} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 var(--container-pad)', maxWidth: 560 }}>
          <h1 style={{ font: 'var(--text-display-md)', color: 'var(--text-inverse)', margin: '0 0 16px', fontFamily: 'var(--font-display)' }}>
            Exceptional stays in exceptional places.
          </h1>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-inverse-muted)', marginBottom: 'var(--space-5)' }}>
            Handpicked homes. Thoughtful design. Memorable stays.
          </p>
          <Button variant="outline-inverse" icon="arrow-right" onClick={() => navigate('stay')}>Explore all properties</Button>
        </div>
      </div>

      {/* Listings, filter bar as the section's header row */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', padding: '0 var(--container-pad) var(--space-9)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid var(--border-subtle)', flexWrap: 'wrap', gap: 20, flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
            <span style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Filter by</span>
            <FilterChip label="All Locations" />
            <FilterChip label="All Guests" />
            <FilterChip label="All Bedrooms" />
            <FilterChip label="All Amenities" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Sort by</span>
            <FilterChip label="Featured" />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 'var(--space-7)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--grid-gap)' }}>
            {listings.map((h) => (
              <div key={h.name}>
                <div style={{ position: 'relative', aspectRatio: '5/4', overflow: 'hidden', cursor: 'pointer' }} onClick={() => navigate('property', h)}>
                  <img src={h.image} alt={h.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: 14, right: 14, width: 32, height: 32, borderRadius: 'var(--radius-pill)', background: 'rgba(245,244,240,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i data-lucide="heart" style={{ width: 15, height: 15, color: 'var(--charcoal-black)' }} />
                  </div>
                </div>
                <div style={{ paddingTop: 14 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 21 }}>{h.name}</div>
                  <div style={{ font: 'var(--text-caption)', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--text-muted)', margin: '4px 0 10px' }}>{h.location}</div>
                  <div style={{ display: 'flex', gap: 16, marginBottom: 10 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                      <i data-lucide="users" style={{ width: 14, height: 14 }} /> {h.guests} Guests
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                      <i data-lucide="bed" style={{ width: 14, height: 14 }} /> {h.bedrooms} Bedroom{h.bedrooms > 1 ? 's' : ''}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: 'var(--text-caption)', color: 'var(--text-secondary)' }}>
                      <i data-lucide="bath" style={{ width: 14, height: 14 }} /> {h.bathrooms} Bathroom{h.bathrooms > 1 ? 's' : ''}
                    </span>
                  </div>
                  <p style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginBottom: 12 }}>{h.summary}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ font: 'var(--text-body-sm)', fontWeight: 600 }}>View this stay</span>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate('property', h); }} style={{ display: 'inline-flex', color: 'var(--text-accent)' }}>
                      <i data-lucide="arrow-right" style={{ width: 16, height: 16 }} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Difference split */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ minHeight: 0, padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>The your host. difference</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '18px 0 var(--space-5)', maxWidth: 380 }}>More than a place to stay.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: 380, marginBottom: 'var(--space-6)' }}>
            Every property we manage is selected for its character, carefully prepared for your comfort and supported by a team that's here when you need us.
          </p>
          <Button variant="ghost" icon="arrow-right" onClick={() => navigate('host')}>Our approach</Button>
        </div>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/site/stay-difference.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Feature row */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ maxWidth: 640, marginBottom: 'var(--space-8)' }}>
          <Eyebrow>What Sets Us Apart</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: '14px 0 0' }}>Every stay, thoughtfully managed.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-7)' }}>
          <FeatureItem icon="sparkles" title="Curated Homes" description="Beautiful homes in prime locations, chosen for their charm, comfort and character." />
          <FeatureItem icon="shield" title="Exceptional Standards" description="Impeccable cleaning, quality linen and thoughtful touches throughout your stay." />
          <FeatureItem icon="user" title="Guest Support" description="We're here before, during and after your stay to ensure everything is seamless." />
          <FeatureItem icon="heart" title="Made for Memories" description="Spaces designed for connection, rest and the moments that matter most." />
        </div>
      </div>

      <Footer onNavigate={nav} />
    </div>
  );
}
window.StayPage = StayPage;
