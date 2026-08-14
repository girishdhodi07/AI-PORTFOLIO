import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <div
      className="card"
      id={`project-card-${project.id}`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="project-image"
      />

      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <small>{project.technologies}</small>

      <div className="card-buttons">
        <Link
          to={`/project/${project.id}`}
          state={{ fromProjectId: project.id }}
          className="project-btn"
        >
          👁 View Project
        </Link>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="github-btn"
        >
          💻 GitHub
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;