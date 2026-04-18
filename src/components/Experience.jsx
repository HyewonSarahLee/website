import { useState } from 'react'
import './Experience.css'

const jobs = [
  {
    id: 'dawa',
    company: 'DAWA',
    role: 'HR Consultant Intern (Remote)',
    period: 'Jan 2026 – Present',
    bullets: [
      'Tailored 2+ PPT designs for leadership conference serving 30+ attendees',
      'Researched up-to-date economic data (GDP per capita, etc.) using 2+ research tools',
      'Constructed consistent visuals aligned with brand text fonts and colors',
    ],
  },
  {
    id: 'swift',
    company: 'Swift Compute',
    role: 'Marketing Intern (Remote)',
    period: 'Nov 2025 – Dec 2025',
    bullets: [
      'Created end-to-end branding strategy for a GPU cloud service startup',
      'Crafted 20+ content pieces across X and LinkedIn, driving 100+ follower growth',
      'Gathered and analyzed content performance data in Excel using 5+ KPIs',
      'Strategized X and LinkedIn reply cadence, achieving 100+ impressions on average',
    ],
  },
  {
    id: 'radio',
    company: 'University Radio',
    role: 'Scriptwriter & DJ',
    period: 'Mar 2024 – Present',
    bullets: [
      'Produced and distributed multimedia content (radio scripts, social media posts) reaching 30,000+',
      'Collaborated with 11 members, synthesizing diverse ideas into cohesive narratives',
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState('dawa')
  const job = jobs.find(j => j.id === active)

  return (
    <section id="experience" className="experience">
      <div className="container">
        <p className="section-label">Where I've Worked</p>
        <h2 className="section-title">Experience</h2>

        <div className="exp-layout">
          <ul className="exp-tabs">
            {jobs.map(j => (
              <li key={j.id}>
                <button
                  className={active === j.id ? 'active' : ''}
                  onClick={() => setActive(j.id)}
                >
                  {j.company}
                </button>
              </li>
            ))}
          </ul>

          <div className="exp-panel">
            <div className="exp-header">
              <h3 className="exp-role">{job.role}</h3>
              <span className="exp-at"> @ <strong>{job.company}</strong></span>
            </div>
            <p className="exp-period">{job.period}</p>
            <ul className="exp-bullets">
              {job.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
