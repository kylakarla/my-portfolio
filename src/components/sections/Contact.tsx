import { LinkedinIcon, GithubIcon } from "../../icons/icons"

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <p className="section-label">LET'S CONNECT</p>
          <h2 className="section-title">
            Get In Touch<span className="title-dot">.</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="contact-grid">
          <a
            href="https://www.linkedin.com/in/karl-markus-saukand-4b699634b/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <LinkedinIcon />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/kylakarla"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <GithubIcon />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact