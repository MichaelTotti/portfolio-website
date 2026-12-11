import ArrowIcon from './ArrowIcon.jsx'

export default function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-main">
        <a className="footer-title" href="mailto:hello@michaeltotti.design">
          Get in touch <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <a className="wordmark" href="#top" aria-label="Back to top">
          MT<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Michael Totti</span>
      </div>
    </footer>
  )
}
