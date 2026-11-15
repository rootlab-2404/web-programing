import ProjectCard from "./ProjectCard";

// Shows the projects that match the current filter.
function ProjectList({ projects, filter }) {
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  // Conditional rendering: a friendly message when nothing matches
  if (visible.length === 0) {
    return <p className="empty">No projects use {filter} yet.</p>;
  }

  return (
    <>
      <p className="result" role="status">
        Showing {visible.length} of {projects.length} projects
        {filter !== "All" && ` using ${filter}`}
      </p>
      <ul className="project-list">
        {visible.map((project) => (
          // A unique, stable key: the project id, not the array index
          <li key={project.id}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default ProjectList;
