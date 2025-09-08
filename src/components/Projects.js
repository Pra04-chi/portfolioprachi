import React from "react";

function Projects() {
  const projects = [
    { title: "MOVIEDUX", desc: "MovieDux is a web application designed to streamline movie discovery and management for users." },
    { title: "Bug-Blaster", desc: "Bug Blaster is a software project developed to identify, track, and manage bugs efficiently." },
  ];

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects">
          {projects.map((p, idx) => (
            <div key={idx} className="project-card">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
