export default function Header({ onAddProject, projectCount }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Michael Totti, home">
        MT<span>.</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Index <span>({String(projectCount).padStart(2, '0')})</span></a>
        <a href="#about">About</a>
      </nav>
      <button className="header-cta" onClick={onAddProject} type="button">
        New project <span aria-hidden="true">+</span>
      </button>
    </header>
  )
}
