import { useState } from 'react'
import './Projects.css'

const projects = [
  {
    id: 'validateu',
    tag: 'Branding · Research',
    title: 'ValidateU',
    subtitle: 'Marketing Research Agency for Student Founders',
    period: 'Jan 2026 – Present',
    tools: ['Excel', 'Python', 'Reddit API'],
    desc: 'Building a student-accessible marketing research agency that delivers customer interviews, secondary market research, online surveys for demand/pricing validation, and follow-up action recommendations.',
    bullets: [
      'Conducted social media listening by scraping and analyzing Reddit data',
      'Designed quantitative synthesis analysis across 3 ICP hypotheses',
      'Created mood board for visual brand storytelling',
    ],
    highlight: '3 ICP hypotheses validated',
    color: '#284b63',
  },
  {
    id: 'netflix',
    tag: 'Social Listening · Analytics',
    title: 'Netflix Subscription',
    subtitle: 'Social Media Listening Study',
    period: 'Jan 2026 – May 2026',
    tools: ['SQL', 'Tableau', 'Meltwater'],
    desc: 'End-to-end social media listening study on Netflix subscription sentiment, capturing high-purity posts and identifying churn drivers through advanced Boolean queries and dashboard design.',
    bullets: [
      'Engineered multi-stage Boolean query using NEAR/n operators — captured 17,390 posts within 20K quota',
      'Found 66.3% negative sentiment; price sensitivity drove 19% of total discourse',
      'Wrote SQL CASE statements to classify competitor mentions and priority tags',
      'Quantified competitor switching at 12% — Disney+, Hulu, Max as top alternatives',
      'Designed a 9-panel Tableau dashboard mapping sentiment, switching, reach vs. engagement',
    ],
    highlight: '17,390 posts analyzed',
    color: '#3c6e71',
  },
  {
    id: 'pizza',
    tag: 'Media Strategy · Competition',
    title: 'Eyes On The Pies',
    subtitle: 'Texas AdPitch Competition',
    period: 'March 2026',
    tools: ['Mintel', 'Canva', 'Technomic', 'Pew Research'],
    desc: '24-hour advertising pitch competition as Media Strategist — developed a campaign to grow weekday foot traffic for The Pizza Press, a fast-casual Austin restaurant.',
    bullets: [
      'Researched Gen Z and young professional media habits via Technomic, Pew Research, Mintel',
      'Built the "Early Professional" consumer persona with full awareness-to-loyalty journey map',
      'Translated LTV:CAC ratios and geofencing conversion benchmarks into actionable recommendations',
    ],
    highlight: '24-hour competition',
    color: '#353535',
  },
]

export default function Projects() {
  const [hovered, setHovered] = useState(null)
  return (
    <section id="projects" className="projects">
      <div className="container">
        <p className="section-label">What I've Built</p>
        <h2 className="section-title">Research Projects</h2>

        <div className="projects-scroll">
          {projects.map(p => (
            <article
              key={p.id}
              className={`project-card${hovered === p.id ? ' hovered' : ''}`}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--card-color': p.color }}
            >
              <div className="card-top">
                <span className="card-tag">{p.tag}</span>
                <span className="card-period">{p.period}</span>
              </div>

              <h3 className="card-title">{p.title}</h3>
              <p className="card-subtitle">{p.subtitle}</p>
              <p className="card-desc">{p.desc}</p>

              <ul className="card-bullets">
                {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>

              <div className="card-footer">
                <div className="card-tools">
                  {p.tools.map(t => <span key={t} className="tool-badge">{t}</span>)}
                </div>
                <div className="card-highlight">{p.highlight}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
