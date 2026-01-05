import { BriefcaseIcon } from "../../icons/icons"

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="section-header">
          <p className="section-label">MY JOURNEY</p>
          <h2 className="section-title">
            Experience<span className="title-dot">.</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-icon">
              <BriefcaseIcon />
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="job-title">Web developer intern (Frontend Lead)</h3>
                <span className="date-badge">Mar 2025 – Jun 2025</span>
              </div>
              <p className="company-name">Register OÜ</p>
              <p className="job-description">
               Took responsibility for coordinating frontend development tasks during the internship.
Acted as the main point of contact between developers and designers.
Assigned and organized frontend-related tasks within the team.
Implemented features and fixes using PHP and JavaScript.
Resolved routing, dynamic URL logic, and global styling issues.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
