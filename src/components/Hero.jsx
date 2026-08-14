import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <h1>🤖 Girish AI Hub</h1>

      <h2>AI & Computer Vision Developer</h2>

      <p>
        Building real-time AI projects using Python,
        OpenCV, MediaPipe and Machine Learning.
      </p>

      <a href="/#projects" className="hero-project-btn">
  View My Projects
</a>
    </section>
  );
}

export default Hero;