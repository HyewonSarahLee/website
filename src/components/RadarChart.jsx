import './RadarChart.css'

const SIZE    = 320
const CENTER  = SIZE / 2
const MAX_R   = 120
const MAX_VAL = 5

function polar(angle, r) {
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  }
}

function axisAngle(i, n) {
  return (2 * Math.PI * i) / n - Math.PI / 2
}

function toPoints(values) {
  return values.map((v, i) => {
    const a = axisAngle(i, values.length)
    const r = (v / MAX_VAL) * MAX_R
    return polar(a, r)
  })
}

function pts(points) {
  return points.map(p => `${p.x},${p.y}`).join(' ')
}

export default function RadarChart({ skills, activeIndex, onHover, onSelect }) {
  const n       = skills.length
  const current = skills.map(s => s.current)
  const target  = skills.map(s => s.target)
  const curPts  = toPoints(current)
  const tgtPts  = toPoints(target)
  const levels  = MAX_VAL

  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="radar-svg"
      aria-label="Skills radar chart"
    >
      {/* Ring grid */}
      {Array.from({ length: levels }).map((_, lvl) => {
        const r = ((lvl + 1) / levels) * MAX_R
        const ring = Array.from({ length: n }, (_, i) => polar(axisAngle(i, n), r))
        return (
          <g key={lvl}>
            <polygon points={pts(ring)} className="radar-ring" />
            <text
              x={CENTER + 3}
              y={CENTER - r + 3}
              className="radar-ring-num"
            >
              {lvl + 1}
            </text>
          </g>
        )
      })}

      {/* Axis lines */}
      {skills.map((_, i) => {
        const a    = axisAngle(i, n)
        const end  = polar(a, MAX_R)
        const active = activeIndex === i
        return (
          <line
            key={i}
            x1={CENTER} y1={CENTER}
            x2={end.x} y2={end.y}
            className={`radar-axis-line${active ? ' active' : ''}`}
          />
        )
      })}

      {/* Target polygon */}
      <polygon points={pts(tgtPts)} className="radar-poly target" />

      {/* Current polygon */}
      <polygon points={pts(curPts)} className="radar-poly current" />

      {/* Target dots */}
      {tgtPts.map((p, i) => (
        <circle
          key={i} cx={p.x} cy={p.y}
          r={activeIndex === i ? 5.5 : 3.5}
          className={`radar-dot target-dot${activeIndex === i ? ' active' : ''}`}
        />
      ))}

      {/* Current dots */}
      {curPts.map((p, i) => (
        <circle
          key={i} cx={p.x} cy={p.y}
          r={activeIndex === i ? 5.5 : 3.5}
          className={`radar-dot current-dot${activeIndex === i ? ' active' : ''}`}
        />
      ))}

      {/* Invisible hit areas for each axis */}
      {skills.map((_, i) => {
        const a   = axisAngle(i, n)
        const end = polar(a, MAX_R + 30)
        return (
          <line
            key={i}
            x1={CENTER} y1={CENTER}
            x2={end.x} y2={end.y}
            strokeWidth="20"
            stroke="transparent"
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(i)}
          />
        )
      })}

      {/* Axis labels */}
      {skills.map((s, i) => {
        const a      = axisAngle(i, n)
        const pt     = polar(a, MAX_R + 24)
        const active = activeIndex === i

        let anchor = 'middle'
        if (pt.x < CENTER - 8) anchor = 'end'
        if (pt.x > CENTER + 8) anchor = 'start'

        return (
          <text
            key={i}
            x={pt.x}
            y={pt.y + 4}
            textAnchor={anchor}
            className={`radar-axis-label${active ? ' active' : ''}`}
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onSelect(i)}
          >
            {s.name}
          </text>
        )
      })}
    </svg>
  )
}
