// A row of technology buttons. It doesn't store the filter itself:
// it shows what the parent says is active and calls onChange when clicked.
function FilterBar({ technologies, active, counts, onChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter projects by technology">
      {technologies.map((tech) => (
        <button
          key={tech}
          type="button"
          className="filter-btn"
          aria-pressed={active === tech}
          onClick={() => onChange(tech)}
        >
          {tech} <span className="count">{counts[tech]}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
