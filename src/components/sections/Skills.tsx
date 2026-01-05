import { LayersIcon, ServerIcon, TerminalIcon } from "../../icons/icons"

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <p className="section-label">MY TOOLKIT</p>
          <h2 className="section-title">
            Tech Stack<span className="title-dot">.</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-icon">
              <LayersIcon />
            </div>
            <h3 className="skill-category">Frontend</h3>
            <div className="skill-tags">
              <span className="skill-tag">React</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">Tailwind CSS</span>
              <span className="skill-tag">Bootstrap</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <ServerIcon />
            </div>
            <h3 className="skill-category">Backend</h3>
            <div className="skill-tags">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">MariaDB</span>
              <span className="skill-tag">PHP</span>
              <span className="skill-tag">Java</span>
              <span className="skill-tag">Phaser.js</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <TerminalIcon />
            </div>
            <h3 className="skill-category">Tools</h3>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">Docker</span>
              <span className="skill-tag">Figma</span>
               <span className="skill-tag">VsCode</span>
               <span className="skill-tag">IntelliJ</span>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
