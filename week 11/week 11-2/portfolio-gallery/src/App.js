import { useState } from "react";
import FilterBar from "./components/FilterBar";
import ProjectList from "./components/ProjectList";
import { projects, technologies } from "./data/projects";
import "./App.css";

// The parent: it owns the selected filter and passes data down as props.
function App() {
  const [filter, setFilter] = useState("All");

  // How many projects use each technology (shown on the buttons)
  const counts = Object.fromEntries(
    technologies.map((t) => [
      t,
      t === "All" ? projects.length : projects.filter((p) => p.tech.includes(t)).length,
    ])
  );

  return (
    <main className="gallery" style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px" }}>
      <h1>Asadbek Nosirjonov · Portfolio Gallery</h1>
      <p>Web Programming projects, filtered by technology.</p>
      <FilterBar
        technologies={technologies}
        active={filter}
        counts={counts}
        onChange={setFilter}
      />
      <ProjectList projects={projects} filter={filter} />
    </main>
  );
}

export default App;
