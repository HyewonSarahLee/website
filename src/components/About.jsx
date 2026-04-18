import './About.css'

const education = [
  {
    school: 'University of Texas at Austin',
    degree: 'Bachelor\'s in Advertising (Exchange Student)',
    period: 'Jan 2026 – May 2026',
    courses: ['Customer Analytics & Database Marketing', 'Digital Social Media Analytics', 'Brand Storytelling'],
  },
  {
    school: 'Ewha Woman\'s University',
    degree: 'Communication & Media + Business Administration, GPA 3.76/4.0',
    period: 'Mar 2024 – Feb 2028',
    courses: ['Statistics for Business', 'Advertising PR Digital Analytics (400 Level)'],
  },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <div className="about-left">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title">Turning Data Into<br />Brand Decisions</h2>
          <p className="about-text">
            I'm Hyewon Lee, a marketing researcher and analytics student with a passion
            for turning messy datasets into clear strategic direction. I combine quantitative
            chops — SQL, Python, Tableau — with a storyteller's instinct for what an audience
            actually needs to hear.
          </p>
          <p className="about-text">
            Currently on exchange at UT Austin, I work across social media listening,
            ICP design, and branding research, building tools that help early-stage
            founders understand their market before they waste a dollar.
          </p>

          <div className="about-pills">
            {['Python', 'SQL', 'Tableau', 'Meltwater', 'Excel', 'Canva', 'Mintel'].map(t => (
              <span key={t} className="pill">{t}</span>
            ))}
          </div>
        </div>

        <div className="about-right">
          <p className="section-label">Education</p>
          <div className="edu-list">
            {education.map((e, i) => (
              <div key={i} className="edu-card">
                <div className="edu-header">
                  <h3 className="edu-school">{e.school}</h3>
                  <span className="edu-period">{e.period}</span>
                </div>
                <p className="edu-degree">{e.degree}</p>
                <ul className="edu-courses">
                  {e.courses.map(c => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
