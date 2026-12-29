/* A Journal guide. Same NavBar/Footer as every page; a normal scrolling
   page. Items with a photo get a two-column feature row (alternating sides);
   text-only items become compact cards. */
function ArticlePage({ guide, navigate }) {
  const { NavBar, Footer, Eyebrow } = window.YourHostDesignSystem_75d3b7;
  const all = [...window.YH_GUIDES, ...window.YH_ARTICLES];
  const g = guide || all[0];
  const isHost = g.audience === 'host';
  const more = all.filter((x) => x.slug !== g.slug && x.audience === g.audience).slice(0, 3);

  const nav = (l) => {
    if (l === 'Home') navigate('home');
    if (l === 'Stay') navigate('stay');
    if (l === 'Journal') navigate('journal');
    if (l === 'About') navigate('about');
    if (l === 'Host with us') navigate('host');
    if (l === 'Enquire') navigate('contact');
  };

  const eyebrow = { font: 'var(--text-eyebrow)', letterSpacing: 'var(--letter-spacing-eyebrow)', textTransform: 'uppercase' };
  const jump = (id) => (e) => { e.preventDefault(); document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const slugId = (t) => 'g-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  let featureIdx = 0;

  const textBlock = (it) => (
    <>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, lineHeight: 1.2, marginBottom: 8 }}>{it.name}</div>
      {it.locals && <div style={{ ...eyebrow, color: 'var(--text-accent)', marginBottom: 12 }}>{it.locals} locals recommend</div>}
      {(it.paras || []).map((t) => <p key={t} style={{ font: 'var(--text-body)', color: 'var(--text-secondary)', marginBottom: 12, maxWidth: 520 }}>{t}</p>)}
      {it.bullets && (
        <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {it.bullets.map((b) => <li key={b} style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{b}</li>)}
        </ul>
      )}
    </>
  );

  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      {/* Hero */}
      <div style={{ position: 'relative', minHeight: 'min(72vh, 640px)', display: 'flex', flexDirection: 'column' }}>
        <img src={g.hero || g.image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.2) 60%, rgba(13,13,13,0.4) 100%)' }} />
        <div style={{ position: 'relative', zIndex: 1, flexShrink: 0 }}><NavBar solid={false} active="Journal" onNavigate={nav} /></div>
        <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 var(--container-pad) 56px' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('journal'); }} style={{ ...eyebrow, color: 'var(--text-inverse-muted)', marginBottom: 18 }}>← Journal</a>
          <div style={{ ...eyebrow, color: 'var(--noble-yellow)', marginBottom: 12 }}>{g.category}</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(40px, 6vw, 84px)', lineHeight: 1.02, color: 'var(--text-inverse)', margin: 0, maxWidth: 920 }}>{g.title}</h1>
          <div style={{ font: 'var(--text-body-sm)', color: 'var(--text-inverse-muted)', marginTop: 18 }}>{g.readTime} · Updated {g.date}</div>
        </div>
      </div>

      {/* Intro + jump links */}
      <div style={{ padding: 'var(--space-8) var(--container-pad) var(--space-6)', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 'var(--space-9)', alignItems: 'start' }}>
        <div>
          {g.intro.map((t) => <p key={t} style={{ font: 'var(--text-body-lg)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', maxWidth: 680 }}>{t}</p>)}
        </div>
        <div style={{ border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: 'var(--space-5)' }}>
          <div style={{ ...eyebrow, color: 'var(--text-muted)', marginBottom: 12 }}>In this guide</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {g.groups.map((gr) => (
              <a key={gr.title} href={'#' + slugId(gr.title)} onClick={jump(slugId(gr.title))} style={{ font: 'var(--text-body-sm)', color: 'var(--text-primary)' }}>{gr.title}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Groups */}
      <div style={{ padding: '0 var(--container-pad) var(--space-9)' }}>
        {g.groups.map((gr) => (
          <section key={gr.title} id={slugId(gr.title)} style={{ paddingTop: 'var(--space-8)', scrollMarginTop: 20 }}>
            <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14, marginBottom: 'var(--space-7)' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, margin: 0 }}>{gr.title}</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
              {gr.items.some((it) => it.image) ? gr.items.map((it) => {
                if (!it.image) return <div key={it.name} style={{ maxWidth: 640 }}>{textBlock(it)}</div>;
                const flip = featureIdx++ % 2 === 1;
                return (
                  <div key={it.name} style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 'var(--space-8)', alignItems: 'center' }}>
                    <div style={{ order: flip ? 2 : 1, aspectRatio: '4/3', overflow: 'hidden', background: 'var(--surface-sunken)' }}>
                      <img src={it.image} alt={it.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                    <div style={{ order: flip ? 1 : 2 }}>{textBlock(it)}</div>
                  </div>
                );
              }) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)' }}>
                  {gr.items.map((it) => (
                    <div key={it.name} style={{ border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: 'var(--space-5) var(--space-6)' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: (it.paras && it.paras.length) || it.bullets ? 8 : 0 }}>{it.name}</div>
                      {(it.paras || []).map((t) => <p key={t} style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{t}</p>)}
                      {it.bullets && <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5 }}>{it.bullets.map((b) => <li key={b} style={{ font: 'var(--text-body-sm)', color: 'var(--text-secondary)' }}>{b}</li>)}</ul>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}
        {g.source && (
          <div style={{ marginTop: 'var(--space-8)' }}>
            <a href={g.source.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', font: 'var(--text-body-sm)', fontWeight: 700, letterSpacing: 'var(--letter-spacing-button)', textTransform: 'uppercase', borderBottom: '2px solid var(--noble-yellow)', paddingBottom: 3, color: 'var(--text-primary)' }}>
              {g.source.label} ↗
            </a>
          </div>
        )}
      </div>

      {/* CTA */}
      <div style={{ background: 'var(--charcoal-black)', padding: 'var(--space-9) var(--container-pad)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Eyebrow tone="inverse">{isHost ? 'Host with us' : 'Stay with us'}</Eyebrow>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, color: 'var(--text-inverse)', margin: '16px 0 var(--space-6)', maxWidth: 620 }}>{isHost ? 'Let’s talk about your home.' : 'Stay close to all of it.'}</div>
        <a href="#" onClick={(e) => { e.preventDefault(); if (isHost) navigate('contact', 'host'); else navigate('stay'); }} style={{ display: 'inline-flex', gap: 8, padding: '14px 22px', background: 'var(--noble-yellow)', color: 'var(--charcoal-black)', font: 'var(--text-body-sm)', fontWeight: 700, letterSpacing: 'var(--letter-spacing-button)', textTransform: 'uppercase' }}>{isHost ? 'Enquire about hosting →' : 'Explore our stays →'}</a>
      </div>

      {/* More guides */}
      <div style={{ padding: 'var(--space-9) var(--container-pad)' }}>
        <div style={{ ...eyebrow, color: 'var(--text-muted)', paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)', marginBottom: 'var(--space-6)' }}>More from the Journal</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-7)' }}>
          {more.map((m) => (
            <a key={m.slug} href="#" onClick={(e) => { e.preventDefault(); navigate('article', m); }} style={{ display: 'block', color: 'inherit' }}>
              <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: 'var(--surface-sunken)' }}>
                <img src={m.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div style={{ ...eyebrow, color: 'var(--text-accent)', margin: '16px 0 8px' }}>{m.category}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: 1.25 }}>{m.title}</div>
            </a>
          ))}
        </div>
      </div>

      <Footer onNavigate={nav} />
    </div>
  );
}
window.ArticlePage = ArticlePage;
