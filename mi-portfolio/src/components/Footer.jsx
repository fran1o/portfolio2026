import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        
        <div className="text-center text-md-start">
          <small>© 2026 - Francisco Gonzalez | Portfolio</small>
        </div>

        <div className="d-flex gap-3">
          <a
            href="https://github.com/Fran1o"
            target="_blank"
            rel="noreferrer"
            className="text-light"
          >
            <FaGithub size={30} />
          </a>

          <a
            href="https://www.linkedin.com/in/francisco-gonzalez-74b055234/"
            target="_blank"
            rel="noreferrer"
            className="text-light"
          >
            <FaLinkedin size={30} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;