function ArticleCard({ article, open }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a href="#" onClick={(e) => { e.preventDefault(); open(article); }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ display: 'block', color: 'inherit' }}>
      <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: 'var(--surface-sunken)' }}>
        <img src={article.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s ease', transform: hover ? 'scale(1.05)' : 'scale(1)' }} />
      </div>
      <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-accent)', margin: '18px 0 8px' }}>{article.category}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.25, textDecoration: hover ? 'underline' : 'none', textDecorationColor: 'var(--noble-yellow)', textUnderlineOffset: 5, textDecorationThickness: 2 }}>{article.title}</div>
      <div style={{ font: 'var(--text-caption)', color: 'var(--text-muted)', marginTop: 10 }}>{article.readTime} · {article.date}</div>
    </a>
  );
}

function JournalPage({ navigate }) {
  const { PageBanner, Footer, Eyebrow, Button } = window.YourHostDesignSystem_75d3b7;

  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
  };

  /* One journal for both audiences — guests get local guides, owners get
     hosting insight — filtered by topic rather than split across two sites. */
  const guideArticles = window.YH_GUIDES.map((g) => ({ audience: 'guest', category: g.category, title: g.title, description: g.summary, readTime: g.readTime, date: g.date, image: g.image, guide: g }));
  const writtenArticles = window.YH_ARTICLES.map((g) => ({ audience: g.audience, category: g.category, title: g.title, description: g.summary, readTime: g.readTime, date: g.date, image: g.image, guide: g }));

  const hostArticles = writtenArticles.filter((a) => a.audience === 'host');
  const guestArticles = [...guideArticles, ...writtenArticles.filter((a) => a.audience === 'guest')];
  const articles = [];
  for (let i = 0; i < Math.max(guestArticles.length, hostArticles.length); i++) {
    if (guestArticles[i]) articles.push(guestArticles[i]);
    if (hostArticles[i]) articles.push(hostArticles[i]);
  }
  const open = (a) => { if (a.guide) navigate('article', a.guide); };

  const topics = [
    { label: 'All', audience: null },
    { label: 'Guest guides', audience: 'guest' },
    { label: 'Hosting', audience: 'host' },
  ];

  const [topic, setTopic] = React.useState('All');
  const active = topics.find((t) => t.label === topic);
  const list = active.audience ? articles.filter((a) => a.audience === active.audience) : articles;
  const featured = list[0];
  const rest = list.slice(1);
  const [featHover, setFeatHover] = React.useState(false);

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      <PageBanner
        image="../../assets/properties/hush/neighbourhood.jpg"
        position="center 55%"
        active="Journal"
        onNavigate={nav}
        eyebrow="Journal"
        title={<>Stories, guides and ideas<span style={{ color: 'var(--noble-yellow)' }}>.</span></>}
        subtitle="Local guides for guests. Hosting insight for homeowners."
      />

      {/* Topic tabs */}
      <div style={{ margin: '0 var(--container-pad)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', gap: 32 }}>
          {topics.map((t) => (
            <span key={t.label} onClick={() => setTopic(t.label)} style={{
              font: 'var(--text-body-sm)', fontWeight: t.label === topic ? 600 : 400, cursor: 'pointer', padding: '14px 0',
              color: t.label === topic ? 'var(--text-primary)' : 'var(--text-secondary)',
              borderBottom: t.label === topic ? '2px solid var(--noble-yellow)' : '2px solid transparent', marginBottom: -1,
            }}>{t.label}</span>
          ))}
        </div>
        <span style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>{list.length} articles</span>
      </div>

      {/* Featured */}
      <div style={{ padding: 'var(--space-8) var(--container-pad) 0' }}>
        <a key={featured.title} href="#" onClick={(e) => { e.preventDefault(); open(featured); }} onMouseEnter={() => setFeatHover(true)} onMouseLeave={() => setFeatHover(false)}
          style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 'var(--space-8)', alignItems: 'center', color: 'inherit' }}>
          <div style={{ aspectRatio: '3/2', overflow: 'hidden', background: 'var(--surface-sunken)' }}>
            <img src={featured.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.7s ease', transform: featHover ? 'scale(1.04)' : 'scale(1)' }} />
          </div>
          <div>
            <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-accent)', marginBottom: 14 }}>Featured · {featured.category}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 3.4vw, 46px)', lineHeight: 1.12, marginBottom: 'var(--space-4)' }}>{featured.title}</div>
            {featured.description && (
              <p style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', marginBottom: 'var(--space-5)', maxWidth: 440 }}>{featured.description}</p>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <span style={{ font: 'var(--text-body-sm)', fontWeight: 700, letterSpacing: 'var(--letter-spacing-button)', textTransform: 'uppercase', borderBottom: '2px solid var(--noble-yellow)', paddingBottom: 3 }}>Read article →</span>
              <span style={{ font: 'var(--text-caption)', color: 'var(--text-muted)' }}>{featured.readTime} · {featured.date}</span>
            </div>
          </div>
        </a>
      </div>

      {/* Article grid */}
      <div style={{ padding: 'var(--space-9) var(--container-pad) var(--space-9)' }}>
        <div style={{ font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase', color: 'var(--text-muted)', paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)', marginBottom: 'var(--space-7)' }}>
          Latest
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-8) var(--space-7)' }}>
          {rest.map((a) => <ArticleCard key={a.title} article={a} open={open} />)}
        </div>
      </div>

      {/* Newsletter sign-up goes back here once there is a mailing list behind it. */}

      <Footer onNavigate={nav} />
    </div>
  );
}
window.JournalPage = JournalPage;
