import { useMemo, useState } from 'react'
import AddProjectForm from './components/AddProjectForm.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectList from './components/ProjectList.jsx'
import SearchBar from './components/SearchBar.jsx'
import startingProjects from './projects.js'

export default function App() {
  const [projects, setProjects] = useState(startingProjects)
  const [query, setQuery] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)

  const filteredProjects = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    if (!searchTerm) return projects

    return projects.filter((project) =>
      [project.title, project.category, project.description, ...project.tags]
        .join(' ')
        .toLowerCase()
        .includes(searchTerm),
    )
  }, [projects, query])

  function addProject(project) {
    setProjects((current) => [project, ...current])
    setQuery('')
    setIsFormOpen(false)
  }

  function openProjectForm() {
    setIsFormOpen(true)
    window.setTimeout(() => {
      document.getElementById('add-project-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
      document.getElementById('project-title')?.focus()
    }, 0)
  }

  return (
    <div className="page-shell">
      <Header onAddProject={openProjectForm} projectCount={projects.length} />
      <main>
        <Hero />
        <section className="work-section" id="work">
          <div className="section-heading">
            <p className="eyebrow">01 / Projects</p>
            <p className="section-note">
              Selected collaborations, identities, and digital objects.
            </p>
          </div>
          <div className="project-controls">
            <SearchBar
              query={query}
              onQueryChange={setQuery}
              projectCount={filteredProjects.length}
            />
            <button
              className="add-inline-button"
              onClick={openProjectForm}
              type="button"
            >
              <span aria-hidden="true">+</span> Add entry
            </button>
          </div>
          {isFormOpen && (
            <AddProjectForm
              onAddProject={addProject}
              onCancel={() => setIsFormOpen(false)}
            />
          )}
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
      <Footer />
    </div>
  )
}
