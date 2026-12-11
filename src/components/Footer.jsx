import ArrowIcon from './ArrowIcon.jsx'

export default function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-main">
        <p className="eyebrow">For projects, conversations, and everything between</p>
        <a className="footer-title" href="mailto:hello@michaeltotti.design">
          Let’s talk<span className="accent">.</span> <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <a className="wordmark" href="#top" aria-label="Back to top">
          MT<span>.</span>
        </a>
        <p>Independent designer &amp; digital maker</p>
        <span>© {new Date().getFullYear()} Michael Totti</span>
      </div>
    </footer>
  )
}
