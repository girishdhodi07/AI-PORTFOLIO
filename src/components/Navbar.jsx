import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        🤖 Girish AI Hub
      </Link>

      <ul className="nav-links">
        <li>
          <Link
  to="/"
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
  Home
</Link>
        </li>

        <li>
          <a href="/#about">About</a>
        </li>

        <li>
          <a href="/#skills">Skills</a>
        </li>

        <li>
          <a href="/#projects">Projects</a>
        </li>

        <li>
          <a href="/#contact">Contact</a>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;