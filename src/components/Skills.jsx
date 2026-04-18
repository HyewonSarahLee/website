import { useState } from 'react'
import RadarChart from './RadarChart'
import SkillDetail from './SkillDetail'
import './Skills.css'

export const SKILLS = [
  {
    name: 'Data Analytics',
    target: 5, current: 4,
    description: 'Collecting, cleaning, and interpreting quantitative data to surface actionable insights across marketing and business contexts.',
    tools: ['Python (Pandas)', 'Excel', 'SQL'],
    experiences: [
      { label: 'Swift Compute', type: 'work',    detail: 'Tracked content performance across 5+ KPIs using Excel, measuring follower growth and impression rates.' },
      { label: 'DAWA',          type: 'work',    detail: 'Researched GDP per capita and macroeconomic indicators using 2+ data research tools.' },
    ],
    projects: [
      { label: 'ValidateU',          detail: 'Designed a quantitative synthesis analysis across 3 ICP hypotheses to validate target customer assumptions.' },
      { label: 'Netflix Social Listening', detail: 'Analyzed 17,390 posts — identified price sensitivity as the top churn driver at 19% of total discourse.' },
    ],
  },
  {
    name: 'Social Listening',
    target: 5, current: 4.5,
    description: 'Mining online conversations at scale using Boolean logic and NLP-adjacent tools to decode sentiment, trends, and competitor positioning.',
    tools: ['Meltwater', 'Reddit API', 'SQL'],
    experiences: [],
    projects: [
      { label: 'Netflix Social Listening', detail: 'Engineered multi-stage Boolean query using NEAR/n proximity operators — captured 17,390 high-purity posts within a 20,000 record quota.' },
      { label: 'ValidateU',          detail: 'Conducted Reddit social media listening to collect raw signals from student founders on pain points and market gaps.' },
    ],
  },
  {
    name: 'Research Methods',
    target: 5, current: 3.5,
    description: 'Applying both primary and secondary research frameworks to validate hypotheses, profile audiences, and guide strategic decisions.',
    tools: ['Mintel', 'Pew Research', 'Technomic', 'Excel'],
    experiences: [
      { label: 'DAWA',       type: 'work', detail: 'Used 2+ research tools to gather up-to-date economic data for leadership conference materials.' },
    ],
    projects: [
      { label: 'ValidateU',     detail: 'Designed survey instruments and ICP research framework for idea validation by student founders.' },
      { label: 'Eyes On The Pies', detail: 'Used Technomic, Pew Research, and Mintel to map Gen Z and young professional media habits within 24 hours.' },
    ],
  },
  {
    name: 'Brand Strategy',
    target: 5, current: 4,
    description: 'Crafting cohesive brand identities — from visual systems to messaging hierarchies — that resonate with a defined audience.',
    tools: ['Canva', 'MS 365', 'Moodboarding'],
    experiences: [
      { label: 'Swift Compute', type: 'work', detail: 'Created an end-to-end branding strategy for a GPU cloud startup, covering tone, visual identity, and content pillars.' },
      { label: 'DAWA',          type: 'work', detail: 'Constructed consistent visuals with brand text, fonts, and colors extracted directly from brand guidelines.' },
    ],
    projects: [
      { label: 'ValidateU', detail: 'Building brand identity for a student-facing research agency — currently developing mood board for visual storytelling.' },
    ],
  },
  {
    name: 'Data Visualization',
    target: 5, current: 4,
    description: 'Designing dashboards and visual narratives that make complex datasets immediately understandable for non-technical stakeholders.',
    tools: ['Tableau', 'Canva', 'Excel'],
    experiences: [
      { label: 'Swift Compute', type: 'work', detail: 'Structured content performance data in Excel visualizations using KPI tracking across platforms.' },
    ],
    projects: [
      { label: 'Netflix Social Listening', detail: 'Designed a 9-panel Tableau dashboard mapping sentiment trends, competitor switching, and reach vs. engagement.' },
    ],
  },
  {
    name: 'Content Creation',
    target: 4.5, current: 4,
    description: 'Producing multimedia content — scripts, social posts, and presentations — that engages audiences and drives measurable platform growth.',
    tools: ['Capcut', 'Canva', 'MS 365', 'LinkedIn / X'],
    experiences: [
      { label: 'Swift Compute',    type: 'work',    detail: 'Crafted 20+ content pieces across X and LinkedIn, driving 100+ follower growth and 100+ average impressions.' },
      { label: 'DAWA',             type: 'work',    detail: 'Tailored 2+ PPT designs for leadership conference serving 30+ attendees.' },
      { label: 'University Radio', type: 'org',     detail: 'Produced radio scripts and social media posts reaching an audience of 30,000+.' },
    ],
    projects: [],
  },
  {
    name: 'Statistical Analysis',
    target: 5, current: 3,
    description: 'Applying statistical reasoning to marketing data — hypothesis testing, sentiment scoring, and demand/pricing signal extraction.',
    tools: ['Python (Pandas)', 'Excel', 'SQL'],
    experiences: [],
    projects: [
      { label: 'Netflix Social Listening', detail: 'Analyzed sentiment distribution (66.3% negative) and quantified competitor switching at 12% of all posts.' },
      { label: 'ValidateU',          detail: 'Built quantitative synthesis framework across 3 hypotheses to validate Ideal Customer Profile assumptions.' },
      { label: 'Eyes On The Pies',   detail: 'Translated LTV:CAC ratios and geofencing conversion benchmarks into campaign recommendations.' },
    ],
  },
  {
    name: 'Python / Coding',
    target: 5, current: 3.5,
    description: 'Writing Python scripts with the Pandas library for data wrangling, analysis pipelines, and e-commerce consumer data processing.',
    tools: ['Python', 'Pandas', 'Jupyter'],
    experiences: [],
    projects: [
      { label: 'ValidateU',            detail: 'Used Python for data collection and analysis of Reddit social listening data.' },
      { label: 'Business Data Analytics Certification', detail: 'Completed hands-on certification with Pandas — processed real consumer data from an e-commerce brand.' },
    ],
  },
]

export default function Skills() {
  const [hovered,  setHovered]  = useState(null)
  const [selected, setSelected] = useState(null)

  const handleRowClick = (i) => {
    setSelected(selected === i ? null : i)
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <p className="section-label">My Toolkit</p>
        <h2 className="section-title">Skills & Gap Analysis</h2>

        <div className="skills-layout">

          {/* LEFT — table */}
          <div className="skills-table-wrap">
            <table className="skills-table">
              <thead>
                <tr>
                  <th className="col-skill">Skill</th>
                  <th className="col-val target-col">
                    <span className="th-dot target-dot-th" /> Target
                  </th>
                  <th className="col-val current-col">
                    <span className="th-dot current-dot-th" /> Current
                  </th>
                </tr>
              </thead>
              <tbody>
                {SKILLS.map((s, i) => (
                  <tr
                    key={s.name}
                    className={[
                      'skill-row',
                      hovered  === i ? 'hovered'  : '',
                      selected === i ? 'selected' : '',
                    ].join(' ')}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleRowClick(i)}
                  >
                    <td className="cell-name">
                      {s.name}
                      <span className="row-arrow">{selected === i ? '▾' : '›'}</span>
                    </td>
                    <td className="cell-val">
                      <div className="val-group">
                        <span className="val-num target-num">{s.target}</span>
                        <MiniBar value={s.target} color="#e05a50" />
                      </div>
                    </td>
                    <td className="cell-val">
                      <div className="val-group">
                        <span className="val-num current-num">{s.current}</span>
                        <MiniBar value={s.current} color="var(--teal)" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="table-legend">
              <span className="leg target-leg"><span />Target</span>
              <span className="leg current-leg"><span />Current</span>
              <span className="leg hint-leg">Click a row to explore</span>
            </div>
          </div>

          {/* RIGHT — radar or detail */}
          <div className="radar-col">
            {selected !== null ? (
              <SkillDetail
                skill={SKILLS[selected]}
                onClose={() => setSelected(null)}
              />
            ) : (
              <RadarChart
                skills={SKILLS}
                activeIndex={hovered}
                onHover={setHovered}
                onSelect={(i) => setSelected(selected === i ? null : i)}
              />
            )}
          </div>

        </div>

        {/* Cert banner */}
        <div className="cert-banner">
          <div className="cert-icon">🏅</div>
          <div>
            <p className="cert-title">Business Data Analytics Certification</p>
            <p className="cert-sub">Python (Pandas Library) · Mar – May 2025</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function MiniBar({ value, color }) {
  return (
    <div className="mini-bar-track">
      <div className="mini-bar-fill" style={{ width: `${(value / 5) * 100}%`, background: color }} />
    </div>
  )
}
