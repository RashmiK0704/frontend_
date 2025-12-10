import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Projects.css";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects/all")
      .then((res) => setProjects(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="projects-section">
      <h2 className="section-title">Our Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project._id}>
            <img src={project.image} alt={project.name} />

            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <button className="read-more-btn">Read More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
