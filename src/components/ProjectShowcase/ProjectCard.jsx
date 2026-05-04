import './ProjectCard.css';

export default function ProjectCard({ name, description, technologies }) {
  return (
    <div className="project-card">
      <h3>{name} ⭐</h3>
      <p>{description}</p>
      <div className="tech-stack">
        {technologies.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>
    </div>
  );
}