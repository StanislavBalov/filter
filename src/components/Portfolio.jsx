import { useState } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";

export default function Portfolio({ filters, projects }) {
  const [selected, setSelected] = useState("All");

  const filteredProjects = selected === "All"
    ? projects
    : projects.filter(p => p.category === selected);

  return (
    <div>
      <Toolbar
        filters={filters}
        selected={selected}
        onSelectFilter={setSelected}
      />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}
