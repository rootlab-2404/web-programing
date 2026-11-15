// One project. It only reads its props and never changes them.
// Default values keep the card working if a prop is missing.
function ProjectCard({ title, description, tech = [], github, demo, type = "Project" }) {
  return (
    <article className="project-card">
      <span className="project-type">{type}</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <ul className="tech-list" aria-label={`${title} technologies`}>
        {tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-links">
        {/* Conditional rendering: only show a link if the project has one */}
        {github && (
          <a href={github}>
            GitHub<span className="sr-only"> code for {title}</span>
          </a>
        )}
        {demo && (
          <a href={demo} className="primary">
            Live demo<span className="sr-only"> of {title}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
