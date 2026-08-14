import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Projects from "../components/Projects";

function Home() {
  const location = useLocation();

  useEffect(() => {
    const projectId = location.state?.scrollToProject;

    if (projectId) {
      setTimeout(() => {
        const projectCard = document.getElementById(
          `project-card-${projectId}`
        );

        if (projectCard) {
          projectCard.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }

        // Clear navigation state
        window.history.replaceState({}, document.title);
      }, 100);
    }
  }, [location.state]);

  return (
    <div className="home-page">
      <Projects />
    </div>
  );
}

export default Home;