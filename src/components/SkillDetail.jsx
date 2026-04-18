import './SkillDetail.css'

const TYPE_LABEL = { work: 'Work', org: 'Leadership', cert: 'Certification' }
const TYPE_COLOR = { work: 'var(--navy)', org: 'var(--teal)', cert: '#e05a50' }

export default function SkillDetail({ skill, onClose }) {
  const gap      = skill.target - skill.current
  const gapLabel = gap <= 0 ? 'At Target' : gap <= 1 ? 'Near Target' : 'Gap to Close'
  const gapColor = gap <= 0 ? 'var(--teal)' : gap <= 1 ? '#f0a500' : '#e05a50'

  return (
    <div className="skill-detail">

      {/* Header */}
      <div className="sd-header">
        <div className="sd-title-row">
          <h3 className="sd-name">{skill.name}</h3>
          <button className="sd-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Level meters */}
        <div className="sd-meters">
          <LevelMeter label="Current" value={skill.current} max={5} color="var(--teal)" />
          <LevelMeter label="Target"  value={skill.target}  max={5} color="#e05a50" />
          <div className="sd-gap-chip" style={{ background: gapColor }}>
            {gap > 0 ? `${gap} pts gap` : gapLabel}
          </div>
        </div>

        <p className="sd-desc">{skill.description}</p>
      </div>

      {/* Tools */}
      <div className="sd-block">
        <p className="sd-block-label">Tools</p>
        <div className="sd-tools">
          {skill.tools.map(t => <span key={t} className="sd-tool">{t}</span>)}
        </div>
      </div>

      {/* Experiences */}
      {skill.experiences.length > 0 && (
        <div className="sd-block">
          <p className="sd-block-label">Experience</p>
          <div className="sd-cards">
            {skill.experiences.map((e, i) => (
              <LinkedCard
                key={i}
                label={e.label}
                detail={e.detail}
                tag={TYPE_LABEL[e.type] || 'Work'}
                color={TYPE_COLOR[e.type] || 'var(--navy)'}
              />
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {skill.projects.length > 0 && (
        <div className="sd-block">
          <p className="sd-block-label">Projects</p>
          <div className="sd-cards">
            {skill.projects.map((p, i) => (
              <LinkedCard
                key={i}
                label={p.label}
                detail={p.detail}
                tag="Project"
                color="var(--teal)"
              />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

function LevelMeter({ label, value, max, color }) {
  const pips = Array.from({ length: max })
  return (
    <div className="level-meter">
      <span className="level-label" style={{ color }}>{label}</span>
      <div className="level-pips">
        {pips.map((_, i) => (
          <div
            key={i}
            className="pip"
            style={{
              background: i < value ? color : 'var(--gray)',
              opacity:    i < value ? 1 : .4,
            }}
          />
        ))}
      </div>
      <span className="level-num" style={{ color }}>{value}/5</span>
    </div>
  )
}

function LinkedCard({ label, detail, tag, color }) {
  return (
    <div className="linked-card" style={{ '--card-accent': color }}>
      <div className="lc-top">
        <span className="lc-tag" style={{ color, borderColor: color }}>{tag}</span>
        <span className="lc-label">{label}</span>
      </div>
      <p className="lc-detail">{detail}</p>
    </div>
  )
}
