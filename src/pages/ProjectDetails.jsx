import {
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";

import projects from "../data/projects";
import { useEffect } from "react";

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Open project details from top
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [id]);

  // Return to the exact project card
  const handleBackToProjects = () => {
    const projectId =
      location.state?.fromProjectId || Number(id);

    navigate("/", {
      state: {
        scrollToProject: projectId,
      },
    });
  };

  const project = projects.find(
    (p) => p.id === Number(id)
  );

  if (!project) {
    return (
      <div className="project-details">
        <h1>Project Not Found</h1>

        <button
          className="back-btn"
          onClick={handleBackToProjects}
        >
          ⬅ Back to Projects
        </button>
      </div>
    );
  }

  return (
    <div className="project-details">

      <h1>{project.title}</h1>

      <p className="project-description">
        {project.description}
      </p>

      <h2>🛠 Technologies</h2>

      <p>
        {project.technologies}
      </p>

      <h2>⭐ Features</h2>

      <ul>
        {project.features?.map(
          (feature, index) => (
            <li key={index}>
              {feature}
            </li>
          )
        )}
      </ul>

      <h2>⚙️ How It Works</h2>

      <p className="how-it-works">
        {project.howItWorks}
      </p>

      <h2>💻 Source Code</h2>

      <pre className="code-box">
        <code>
          {project.code}
        </code>
      </pre>

      <button
        className="back-btn"
        onClick={handleBackToProjects}
      >
        ⬅ Back to Projects
      </button>

    </div>
  );
}

export default ProjectDetails;