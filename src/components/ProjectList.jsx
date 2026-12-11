import ProjectCard from './ProjectCard.jsx'

export default function ProjectList({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <span aria-hidden="true">—</span>
        <h3>No projects found</h3>
        <p>Try another search.</p>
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
