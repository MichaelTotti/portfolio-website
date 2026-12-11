export default function Header({ onAddProject, isAddProjectOpen }) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Michael Totti, home">
        MT<span>.</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">Contact</a>
      </nav>
      <button
        className="header-cta"
        onClick={onAddProject}
        type="button"
        aria-expanded={isAddProjectOpen}
        aria-controls={isAddProjectOpen ? 'add-project-form' : undefined}
      >
        Add project <span aria-hidden="true">+</span>
      </button>
    </header>
  )
}
