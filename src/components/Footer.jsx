export default function Footer({ go }) {
  const nav = (p) => {
    go(p)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <>
      <footer className="footer">
        <div className="footer-brand">
          <div className="nav-logo" onClick={() => nav('home')} style={{ marginBottom: 4 }}>
            <div className="mark">B</div>
            Better Fence Website
          </div>
          <p>
            Premium websites engineered for established fence companies.
            Built to rank. Designed to convert. Crafted to last.
          </p>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Company</h4>
            <span onClick={() => nav('approach')}>Our Approach</span>
            <span onClick={() => nav('work')}>Work</span>
            <span onClick={() => nav('pricing')}>Pricing</span>
            <span onClick={() => nav('clients')}>Clients</span>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <span>Blog</span>
            <span>Free Site Audit</span>
            <span>Fence SEO Guide</span>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <span>hello@betterfencewebsite.com</span>
            <span>Schedule a Call</span>
          </div>
        </div>
      </footer>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Better Fence Website. All rights reserved.
      </div>
    </>
  )
}
