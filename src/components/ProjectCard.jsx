import ArrowIcon from './ArrowIcon.jsx'

export default function ProjectCard({ project, index }) {
  const details = (
    <>
      <div
        className="project-image"
        style={
          project.image
            ? {
                backgroundImage: `linear-gradient(180deg, transparent 62%, rgba(20, 20, 24, .25)), url("${project.image}")`,
              }
            : undefined
        }
      >
        <span className="project-image-index">
          {String(index + 1).padStart(2, '0')} / {project.year}
        </span>
        <span className="project-image-arrow"><ArrowIcon diagonal /></span>
      </div>
      <div className="project-meta">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-category">{project.category}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </>
  )

  return (
    <article className="project-card">
      {project.link ? (
        <a
          className="project-link"
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Visit ${project.title}`}
        >
          {details}
        </a>
      ) : details}
    </article>
  )
}
