import { FadeIn, CTABand } from '../components/shared'

const TESTIMONIALS = [
  { quote: 'We went from page three to the top of Google in our area. But what really changed was the quality of leads — homeowners now call expecting to pay premium prices.', name: 'Mark Stevenson', co: 'Patriot Fence Co.', loc: 'Richmond, VA', init: 'MS' },
  { quote: 'Our old site looked like every other fence company. Now we get compliments from customers before we even give a quote. It changed the entire sales conversation.', name: 'David Chen', co: 'Pacific Fence & Rail', loc: 'Portland, OR', init: 'DC' },
  { quote: 'The ROI wasn\'t even close. We spent more on our previous site and got nothing. Within 60 days of launching, our phone was ringing differently — better jobs, bigger budgets.', name: 'Sarah Mitchell', co: 'Mitchell Fencing', loc: 'Nashville, TN', init: 'SM' },
  { quote: 'I was skeptical about paying more for a website. Then I saw the mockup. Then I saw the traffic. Then I saw the revenue. Now I tell every fence contractor I know.', name: 'Robert Torres', co: 'Torres Fence & Iron', loc: 'Phoenix, AZ', init: 'RT' },
  { quote: 'We had three locations with three different websites that looked nothing alike. Better Fence unified everything and our brand finally feels as big as we actually are.', name: 'Kevin Wright', co: 'Wright Fencing Group', loc: 'Dallas, TX', init: 'KW' },
  { quote: 'The commercial side of our business exploded. Property managers take us seriously now because we look serious online. Landed a $180K contract we never would have gotten before.', name: 'Jennifer Park', co: 'Heritage Fence Works', loc: 'Atlanta, GA', init: 'JP' },
  { quote: 'Other agencies talked a big game but delivered WordPress templates with our logo on them. This team actually built something custom. The difference is visible on every page.', name: 'Mike Sullivan', co: 'Sullivan Fence', loc: 'Chicago, IL', init: 'MS' },
  { quote: 'Best investment I\'ve made in my business in ten years. Not because the website is beautiful — which it is — but because it fundamentally changed who calls us and what they\'re willing to spend.', name: 'Lisa Nguyen', co: 'Precision Fence & Gate', loc: 'Charlotte, NC', init: 'LN' },
  { quote: 'They understood our industry before we had to explain it. The copy, the layout, the conversion strategy — it all felt like they\'d been running a fence company themselves.', name: 'Brandon Hayes', co: 'Iron Rail Fencing', loc: 'Austin, TX', init: 'BH' },
]

const CLIENTS = [
  'Patriot Fence Co.', 'Pacific Fence & Rail', 'Mitchell Fencing',
  'Torres Fence & Iron', 'Wright Fencing Group', 'Heritage Fence Works',
  'Sullivan Fence', 'Precision Fence & Gate', 'Iron Rail Fencing', 'Summit Fence Co.',
]

export default function ClientsPage({ openModal }) {
  return (
    <>
      <div className="page-hero">
        <FadeIn><div className="sec-label">Our Clients</div></FadeIn>
        <FadeIn delay={0.1}><h1>Fence companies that <em>refuse</em> to blend in.</h1></FadeIn>
        <FadeIn delay={0.2}>
          <p className="lead">
            We work with established contractors who see their website as a competitive
            advantage — not just a line item. Here's what they have to say.
          </p>
        </FadeIn>
      </div>
      <div className="divider" />

      {/* ═══ STATS ═══ */}
      <section className="sec" style={{ paddingBottom: 0 }}>
        <FadeIn>
          <div className="stat-bar" style={{ borderTop: 'none', paddingTop: 0 }}>
            {[
              { n: '40+', l: 'Fence companies served' },
              { n: '4.9', l: 'Average client rating' },
              { n: '94%', l: 'Client retention rate' },
              { n: '3.2×', l: 'Average lead increase' },
            ].map((s, i) => (
              <div className="stat" key={i}>
                <div className="num">{s.n}</div>
                <div className="lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ═══ FEATURED TESTIMONIAL ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)' }}>
        <FadeIn>
          <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: 14, color: 'var(--ac)', letterSpacing: 5, marginBottom: 32 }}>★ ★ ★ ★ ★</div>
            <blockquote style={{
              fontFamily: 'var(--sf)', fontSize: 'clamp(24px,3vw,38px)',
              fontWeight: 400, fontStyle: 'italic', color: 'var(--t1)',
              lineHeight: 1.4, marginBottom: 32,
            }}>
              "Best investment I've made in my business in ten years. It fundamentally
              changed who calls us and what they're willing to spend."
            </blockquote>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 52, height: 52, background: 'var(--bg4)',
                border: '1px solid var(--bdr2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--sf)', fontSize: 18, color: 'var(--ac)',
              }}>LN</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 16, fontWeight: 500 }}>Lisa Nguyen</div>
                <div style={{ fontSize: 13, color: 'var(--t3)' }}>Precision Fence & Gate · Charlotte, NC</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══ TESTIMONIAL GRID ═══ */}
      <section className="sec">
        <FadeIn>
          <div className="sec-label">Testimonials</div>
          <h2 className="sec-h" style={{ marginBottom: 48 }}>In their <em>own words.</em></h2>
        </FadeIn>
        <div className="grid-3">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.04}>
              <div className="card" style={{
                padding: 'clamp(24px,2.5vw,36px)',
                display: 'flex', flexDirection: 'column', height: '100%',
              }}>
                <div style={{ color: 'var(--ac)', fontSize: 13, letterSpacing: 3, marginBottom: 16 }}>★ ★ ★ ★ ★</div>
                <p style={{
                  fontFamily: 'var(--sf)', fontSize: 'clamp(15px,1.1vw,17px)',
                  fontWeight: 400, fontStyle: 'italic', color: 'var(--t1)',
                  lineHeight: 1.6, flex: 1, marginBottom: 24,
                }}>
                  "{t.quote}"
                </p>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  paddingTop: 16, borderTop: '1px solid var(--bdr)',
                }}>
                  <div style={{
                    width: 40, height: 40, background: 'var(--bg4)',
                    border: '1px solid var(--bdr2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--sf)', fontSize: 14, color: 'var(--ac)',
                  }}>{t.init}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--t3)' }}>{t.co} · {t.loc}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ═══ CLIENT LOGOS ═══ */}
      <section className="sec" style={{ background: 'var(--bg2)', textAlign: 'center' }}>
        <FadeIn>
          <div style={{
            fontSize: 11, fontWeight: 500, letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--t3)', marginBottom: 36,
          }}>
            Trusted by Fence Companies Across the U.S.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20 }}>
            {CLIENTS.map((name, i) => (
              <div key={i} style={{
                padding: '14px 28px', border: '1px solid var(--bdr)',
                fontSize: 13, color: 'var(--t3)', fontWeight: 500,
                letterSpacing: '0.04em',
              }}>{name}</div>
            ))}
          </div>
        </FadeIn>
      </section>

      <CTABand openModal={openModal} />
    </>
  )
}
