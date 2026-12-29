function AboutPage({ navigate }) {
  const { PageBanner, Footer, Eyebrow, Button } = window.YourHostDesignSystem_75d3b7;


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
      <PageBanner
        image="../../assets/site/promise.jpg"
        position="center 60%"
        active="About"
        onNavigate={nav}
        eyebrow="About"
        title="We are not property managers. We are hosts."
      />

      {/* Intro */}
      <div style={{ padding: 'var(--space-9) var(--container-pad)', maxWidth: 940 }}>
        <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
          We don't list homes. We curate them. Every home in our collection has its own personality,
          story and identity — our role is to elevate each one into a boutique hospitality experience.
        </p>
        <p style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)' }}>
          We partner with homeowners across Cape Town to professionally manage exceptional homes, and
          we curate unforgettable stays for guests who book direct.
        </p>
      </div>

      {/* Team image */}
      <div className="page-section" style={{ position: 'relative' }}>
        <img src="../../assets/site/about-team.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      {/* Homeowners / Guests split */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-9)', padding: 'var(--space-9) var(--container-pad)', alignItems: 'center' }}>
        <div>
          <Eyebrow>For Homeowners</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '14px 0' }}>My home couldn't be in better hands.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
            Professional management, thoughtful hosting, and a brand built around your home — not a listing.
          </p>
          <Button variant="outline" onClick={() => navigate('host')}>Partner With Us</Button>
        </div>
        <div>
          <Eyebrow>For Guests</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 34, margin: '14px 0' }}>I'm about to stay somewhere exceptional.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)' }}>
            More value, more flexibility, and a better experience — always, when you book direct.
          </p>
          <Button variant="dark" onClick={() => navigate('stay')}>Explore Our Collection</Button>
        </div>
      </div>

      <Footer onNavigate={nav} />
    </div>
  );
}
window.AboutPage = AboutPage;
