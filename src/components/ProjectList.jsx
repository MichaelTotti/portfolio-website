import ProjectCard from './ProjectCard.jsx'

export default function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <span aria-hidden="true">—</span>
        <h3>No matching entries</h3>
        <p>Try a different search term or add a new project to the index.</p>
      </div>
    )
  }

  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </div>
  )
}
