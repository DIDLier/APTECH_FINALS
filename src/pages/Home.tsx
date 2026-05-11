import { Link } from 'react-router-dom'
import { skills } from '../data/portfolioData'
import type { Skill } from '../types'

const levelColor: Record<Skill['level'], string> = {
  Beginner: 'secondary',
  Intermediate: 'primary',
  Advanced: 'success',
}

const Home = () => {
  return (
    <main>
      {/* Hero */}
      <section className="hero-section d-flex align-items-center">
        <div className="container text-center text-lg-start">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <p className="mb-2 fs-5" style={{ color: 'var(--accent)' }}>👋 Hello, I'm</p>
              <h1 className="display-3 fw-bold text-white mb-3">
                Nile<br />
                <span style={{ color: 'var(--accent)' }}>IT Student</span>
              </h1>
              <p className="lead mb-4" style={{ color: '#94a3b8' }}>
                A passionate IT student at the University of Baguio, exploring
                front-end development, Java OOP, and IT Ethics.
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start flex-wrap">
                <Link to="/about" className="btn btn-accent btn-lg px-4">About Me</Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg px-4">Contact Me</Link>
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-flex justify-content-center">
              <div className="avatar-circle">
                <span className="avatar-initials">N</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-5" style={{ background: 'var(--light-bg)' }}>
        <div className="container">
          <h2 className="text-center fw-bold mb-2" style={{ color: 'var(--navy)' }}>My Skills</h2>
          <p className="text-center text-muted mb-5">Technologies I work with</p>
          <div className="row g-3">
            {skills.map((skill, index) => (
              <div className="col-6 col-md-4 col-lg-3" key={index}>
                <div className="skill-card h-100 p-3 text-center rounded-3 shadow-sm">
                  <div className="fs-2 mb-2">{skill.icon}</div>
                  <h6 className="fw-bold mb-1">{skill.name}</h6>
                  <span className={`badge bg-${levelColor[skill.level]}`}>
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
