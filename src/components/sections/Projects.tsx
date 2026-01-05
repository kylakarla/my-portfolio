import { CodeIcon } from "../../icons/icons"
import techlabImage from "../../images/techlab.png"

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header">
          <p className="section-label">PROJECTS</p>
          <h2 className="section-title">
            Featured Work<span className="title-dot">.</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <div className="project-image">
              <CodeIcon />
            </div>
            <div className="project-content">
              <h3 className="project-title">PACE (IN PROGRESS)</h3>
              <p className="project-description">
                A mobile app that lets you track your daily steps and cooperate with friends to defeat bosses.
              </p>
              <div className="project-tags">
                <span className="project-tag">React Native</span>
                <span className="project-tag">TypeScript</span>
                <span className="project-tag">Tailwind CSS</span>
                <span className="project-tag">Supabase</span>
              </div>
              <div className="project-actions">
                <a
                  href="https://github.com/CarlRobertMots/PACE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-image">
                <img
    src={techlabImage}
    alt="Techlab game preview"
    className="project-img"
  />
            </div>
            <div className="project-content">
              <h3 className="project-title">Techlab</h3>
              <p className="project-description">
                A game built with Phaser.js featuring multiple mini-games that players complete to progress through the experience.
              </p>
              <div className="project-tags">
                <span className="project-tag">Phaser.js</span>
                <span className="project-tag">JavaScript</span>
                <span className="project-tag">HTML5 Canvas</span>
                <span className="project-tag">React</span>
              </div>
              <div className="project-actions">
                <a
                  href="https://techlab.ita.voco.ee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <div className="project-image">
              <CodeIcon />
            </div>
            <div className="project-content">
              <h3 className="project-title">FinSight</h3>
              <p className="project-description">
               A full-stack web application for tracking personal finances and investments with real-time data and visual analytics.
              </p>
              <div className="project-tags">
                <span className="project-tag">React</span>
                <span className="project-tag">Node.js</span>
                <span className="project-tag">PostgreSQL</span>
                <span className="project-tag">Tailwind CSS</span>
              </div>
              <div className="project-actions">
                <a
                  href="https://github.com/gbrds/FinSight"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
