import { CodeIcon } from "../../icons/icons"

interface NavbarProps {
  onNavigate: (sectionId: string) => void
}

const Navbar = ({ onNavigate }: NavbarProps) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <CodeIcon />
        </div>

        <div className="nav-links">
          <button onClick={() => onNavigate("about")} className="nav-link">
            About
          </button>
          <button onClick={() => onNavigate("skills")} className="nav-link">
            Skills
          </button>
          <button onClick={() => onNavigate("projects")} className="nav-link">
            Projects
          </button>
          <button onClick={() => onNavigate("experience")} className="nav-link">
            Experience
          </button>
          <button onClick={() => onNavigate("contact")} className="nav-link">
            Contact
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
