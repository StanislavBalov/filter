import Portfolio from './components/Portfolio';
import React, { useState } from 'react';
import Toolbar from './components/Toolbar';
import ProjectList from './components/ProjectList';
import './App.css';

const filters = ["All", "Websites", "Flayers", "Business Cards"];

const projects = [
  { img: "/assets/mon.jpg", category: "Business Cards" },
  { img: "/assets/200.jpg", category: "Websites" },
  { img: "/assets/emi_haze.jpg", category: "Websites" },
  { img: "/assets/codystretch.jpg", category: "Websites" },
  { img: "/assets/Triangle_003.jpg", category: "Business Cards" },
  { img: "/assets/place200x290.png", category: "Websites" },
  { img: "/assets/200.jpg", category: "Websites" },
  { img: "/assets/transmission.jpg", category: "Business Cards" },
  { img: "/assets/place200x290_1.png", category: "Websites" },
  { img: "/assets/place200x290_2.png", category: "Flayers" },
  { img: "/assets/the_ninetys_brand.jpg", category: "Websites" },
  { img: "/assets/dia.jpg", category: "Business Cards" },
  { img: "/assets/Triangle_350x197.jpg", category: "Websites" },
  { img: "/assets/transmission.jpg", category: "Business Cards" },
  { img: "/assets/Triangle_350x197_1.jpg", category: "Websites" },
  { img: "/assets/place200x290_3.png", category: "Flayers" }
];

function App() {
  const [selected, setSelected] = useState("All");

  const handleSelectFilter = (filter) => {
    setSelected(filter);
  };

  const filteredProjects = selected === "All"
    ? projects
    : projects.filter(p => p.category === selected);

  return (
    <div className="container">
      <Toolbar
        filters={filters}
        selected={selected}
        onSelectFilter={handleSelectFilter}
      />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;
