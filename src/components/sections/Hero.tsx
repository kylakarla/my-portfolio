import {
  ArrowRightIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  CircleIcon,
} from "../../icons/icons"

interface HeroProps {
  onScrollToProjects: () => void
}

const Hero = ({ onScrollToProjects }: HeroProps) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="status-badge">
          <CircleIcon />
          <span>Available for opportunities</span>
        </div>

        <h1 className="hero-title">Hi, my name is Karl-Markus</h1>

        <p className="hero-description">
          I build clean, scalable applications with a focus on user
          <br />
          experience. Let me help bring your ideas to life.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={onScrollToProjects}>
            View My Work
            <ArrowRightIcon />
          </button>
        </div>

        <div className="social-links">
          <a href="https://github.com/kylakarla" className="social-icon">
            <GithubIcon />
          </a>
          <a href="https://www.linkedin.com/in/karl-markus-saukand-4b699634b/" className="social-icon">
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
