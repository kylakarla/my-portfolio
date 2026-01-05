const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header">
          <p className="section-label">WHO I AM</p>
          <h2 className="section-title">
            About Me<span className="title-dot">.</span>
          </h2>
          <div className="title-underline"></div>
        </div>

        <div className="about-content">
        <p>
          My name is Karl-Markus, a 21-year-old software developer with a strong interest in building clean, modern, and
          user-focused applications. I enjoy turning ideas into functional products and continuously improving how things
          look, feel, and perform.
        </p>

        <p>
          I am currently in my final year of software development studies at Tartu Vocational College, where I have gained
          hands-on experience with both frontend and backend technologies. I value writing readable code, understanding how
          systems work as a whole, and learning through real projects.
        </p>

        <p>
          Outside of coding, I like exploring new tools and technologies, refining my skills, and challenging myself to grow as
          a developer. I’m motivated, detail-oriented, and always open to new opportunities that help me improve professionally.
        </p>
        </div>
      </div>
    </section>
  )
}

export default About
