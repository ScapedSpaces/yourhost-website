/* "Host with us" — the owner-facing page of the single site. Same NavBar and
   Footer as every guest page; owners arrive here from the nav, the hamburger
   menu or the callouts, and enquire through the shared Contact form (which
   opens pre-set to "Listing my home"). */
function HostPage({ navigate }) {
  const { NavBar, Footer, Button, Eyebrow, FeatureItem } = window.YourHostDesignSystem_75d3b7;


  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact', 'host');
  };

  const steps = [
    { n: '01', title: 'Consult', description: 'We get to know your home, your goals and your expectations.' },
    { n: '02', title: 'Prepare', description: 'We prepare your home for guests with our boutique standards and styling guidance.' },
    { n: '03', title: 'Manage', description: 'We market, manage and care for your home and your guests.' },
    { n: '04', title: 'Optimise', description: 'We review, refine and grow performance together.' },
  ];

  const solutions = [
    { icon: 'user', title: 'Full Management', description: 'End-to-end management for hands-off hosting and maximum results.' },
    { icon: 'calendar', title: 'Partial Management', description: 'We manage the details while you stay in control of your calendar.' },
    { icon: 'settings', title: 'Bespoke Solutions', description: 'A tailored approach for unique homes and unique needs.' },
  ];

  const enquire = () => navigate('contact', 'host');

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* Hero */}
      <div className="page-section hero" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <img src="../../assets/site/hero-host.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(13,13,13,0.82) 0%, rgba(13,13,13,0.4) 55%, rgba(13,13,13,0.15) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}>
          <NavBar active="Host with us" onNavigate={nav} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 var(--container-pad)', maxWidth: 540 }}>
          <Eyebrow tone="inverse">Host with us</Eyebrow>
          <h1 style={{ font: 'var(--text-display-md)', color: 'var(--text-inverse)', margin: '14px 0 16px', fontFamily: 'var(--font-display)' }}>
            We help you host with confidence.
          </h1>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-inverse-muted)', marginBottom: 'var(--space-5)' }}>
            Boutique management for exceptional homes. More returns. Less stress. Better experiences.
          </p>
          <Button variant="outline-inverse" icon="arrow-right" onClick={enquire}>Enquire about hosting</Button>
        </div>
      </div>

      {/* Why partner */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ maxWidth: 640, marginBottom: 'var(--space-8)' }}>
          <Eyebrow>Why partner with your host.</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: '14px 0 0' }}>Hospitality expertise. Personal service. Proven results.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-7)' }}>
          <FeatureItem icon="home" title="Maximised Income" description="Strategic pricing, listing optimisation and demand management to grow your returns." />
          <FeatureItem icon="heart" title="Exceptional Guests" description="Thoughtful touches and seamless experiences that earn 5-star reviews and repeat bookings." />
          <FeatureItem icon="shield" title="Complete Care" description="From guest communication to maintenance and cleaning, we handle everything in between." />
          <FeatureItem icon="bar-chart-2" title="Transparent & Reliable" description="Clear reporting, honest communication and a team that treats your home like our own." />
        </div>
      </div>

      {/* Approach */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr' }}>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/site/host-approach.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ minHeight: 0, padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>Our approach</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: '14px 0 var(--space-7)' }}>A simple, thoughtful partnership.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-5)', marginBottom: 'var(--space-6)' }}>
            {steps.map((s) => (
              <div key={s.n}>
                <div style={{ font: 'var(--text-caption)', color: 'var(--text-accent)', marginBottom: 10 }}>{s.n}</div>
                <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', marginBottom: 8 }}>{s.title}</div>
                <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{s.description}</div>
              </div>
            ))}
          </div>
          <Button variant="outline" icon="arrow-right" onClick={enquire}>Start the conversation</Button>
        </div>
      </div>

      {/* Tailored solutions */}
      <div className="page-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--surface-sunken)' }}>
        <div style={{ minHeight: 0, padding: 'var(--space-9) var(--container-pad)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <Eyebrow>Tailored solutions</Eyebrow>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: '14px 0 var(--space-4)', maxWidth: 380 }}>Management solutions designed around you.</h2>
          <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: 380, marginBottom: 'var(--space-6)' }}>
            Whether you're hosting for part of the year or want full-service management, we offer flexible packages to suit your needs.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
            {solutions.map((s) => (
              <div key={s.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <i data-lucide={s.icon} style={{ width: 20, height: 20, color: 'var(--text-primary)', marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase' }}>{s.title}</div>
                  <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{s.description}</div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="ghost" icon="arrow-right" onClick={enquire}>Talk to us about packages</Button>
        </div>
        <div style={{ position: 'relative', minHeight: 0 }}>
          <img src="../../assets/site/host-solutions.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Testimonial */}
      <div className="page-section" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 34, color: 'var(--text-primary)', maxWidth: 780, marginBottom: 'var(--space-6)' }}>
          "Your Host has elevated our property and guest experience in every way. Our bookings are up, our reviews are better, and we finally have peace of mind."
        </div>
        <div style={{ borderLeft: '1px solid var(--border-subtle)', paddingLeft: 'var(--space-5)' }}>
          <div style={{ font: 'var(--text-body-sm)', fontWeight: 600 }}>Karen &amp; Mike</div>
          <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>Homeowners, Camps Bay</div>
        </div>
      </div>

      {/* Closing CTA */}
      <div className="page-section" style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '0 var(--container-pad)', background: 'var(--charcoal-black)',
      }}>
        <Eyebrow tone="inverse">Host with us</Eyebrow>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--text-inverse)', margin: '18px 0 var(--space-6)', maxWidth: 620 }}>
          Let's talk about your home.
        </div>
        <Button variant="primary" icon="arrow-right" onClick={enquire}>Enquire about hosting</Button>
      </div>

      <Footer onNavigate={nav} />
    </div>
  );
}
window.HostPage = HostPage;
