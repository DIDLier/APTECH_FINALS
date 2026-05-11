import { projects } from '../data/portfolioData'

const About = () => {
  return (
    <main className="py-5" style={{ background: 'var(--light-bg)', minHeight: '90vh' }}>
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="fw-bold display-5" style={{ color: 'var(--navy)' }}>About Me</h2>
          <div className="accent-line mx-auto mt-2" />
        </div>

        {/* Bio */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 rounded-4 p-4">
              <div className="row align-items-center g-4">
                <div className="col-md-4 text-center">
                  <div className="avatar-circle mx-auto" style={{ width: 110, height: 110, fontSize: '2.2rem' }}>
                    <span className="avatar-initials">N</span>
                  </div>
                </div>
                <div className="col-md-8">
                  <h4 className="fw-bold" style={{ color: 'var(--navy)' }}>Nile</h4>
                  <p className="text-muted mb-2">🎓 IT Student — University of Baguio</p>
                  <p className="mb-0" style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
                    I'm a dedicated IT student passionate about building web applications,
                    learning Java OOP concepts, and understanding the ethical responsibilities
                    of technology. Currently in my 2nd semester of SY 2025–2026.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8">
            <h4 className="fw-bold mb-3" style={{ color: 'var(--navy)' }}>📚 Education</h4>
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                <div>
                  <h6 className="fw-bold mb-1">University of Baguio</h6>
                  <p className="text-muted mb-1">Bachelor of Science in Information Technology</p>
                  <small className="text-muted">
                    Courses: IT Ethics · Java Programming · Applications Development · Data Governance
                  </small>
                </div>
                <span
                  className="badge rounded-pill px-3 py-2"
                  style={{ background: 'var(--accent)', color: '#fff' }}
                >
                  2025–2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h4 className="fw-bold mb-3" style={{ color: 'var(--navy)' }}>🛠️ Projects</h4>
            <div className="d-flex flex-column gap-3">
              {projects.map((project, index) => (
                <div key={index} className="card border-0 shadow-sm rounded-4 p-4">
                  <h6 className="fw-bold mb-1" style={{ color: 'var(--navy)' }}>{project.title}</h6>
                  <p className="text-muted mb-2 small">{project.description}</p>
                  <div className="d-flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="badge border"
                        style={{ color: 'var(--navy)', borderColor: 'var(--navy) !important' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}

export default About
