// src/components/ProjectShowcase/ProjectShowcase.jsx
import ProjectCard from './ProjectCard';
import './ProjectShowcase.css';

export default function ProjectShowcase({ projects }) {
  return (
    // THABBAT: id="projects" (bil s) ✅
    <section id="projects" className="project-showcase">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            technologies={project.technologies}
          />
        ))}
      </div>
    </section>
  );
}