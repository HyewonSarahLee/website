import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SlideViewer from '../components/SlideViewer'
import presentations from '../data/presentations.js'
import { resolveAssetPath } from '../utils/assetPath'
import './Showcase.css'

export default function Showcase() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(null) // { presentation, startIndex }

  return (
    <div className="showcase">

      {/* Header */}
      <div className="sc-header">
        <button className="sc-back" onClick={() => navigate('/')} aria-label="Back to portfolio">
          ← Back
        </button>
        <div className="sc-hero">
          <p className="section-label">Presentations</p>
          <h1 className="sc-title">Project Showcase</h1>
          <p className="sc-desc">
            Slide decks from research, competition, and branding projects.
            Click any card to view.
          </p>
        </div>
      </div>

      {/* Cards grid */}
      <div className="sc-grid container">
        {presentations.map(p => (
          <PresentationCard
            key={p.id}
            presentation={p}
            onOpen={(startIndex) => setOpen({ presentation: p, startIndex })}
          />
        ))}
      </div>

      {/* Viewer modal */}
      {open && (
        <SlideViewer
          presentation={open.presentation}
          startIndex={open.startIndex}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  )
}

function PresentationCard({ presentation: p, onOpen }) {
  const cover = p.slides[0]

  return (
    <article className="sc-card" style={{ '--card-color': p.color }}>

      {/* Cover preview */}
      <div className="sc-cover" onClick={() => onOpen(0)}>
        <CoverPreview slide={cover} color={p.color} title={p.title} />
        <div className="sc-cover-overlay">
          <span className="sc-play">▶ View Deck</span>
        </div>
        <span className="sc-slide-count">{p.slides.length} slides</span>
      </div>

      {/* Info */}
      <div className="sc-info">
        <span className="sc-cat">{p.category}</span>
        <h2 className="sc-name">{p.title}</h2>
        <p className="sc-subtitle">{p.subtitle}</p>
        <p className="sc-desc-card">{p.description}</p>

        {/* Slide thumbnails row */}
        <div className="sc-thumb-row">
          {p.slides.slice(0, 6).map((s, i) => (
            <button
              key={i}
              className="sc-mini-thumb"
              onClick={() => onOpen(i)}
              title={s.label || `Slide ${i + 1}`}
              style={{ '--color': p.color }}
            >
              {s.type === 'image'
                ? <img src={resolveAssetPath(s.src)} alt={`Slide ${i + 1}`} />
                : <span>{i + 1}</span>
              }
            </button>
          ))}
          {p.slides.length > 6 && (
            <button className="sc-mini-thumb sc-mini-more" onClick={() => onOpen(6)}>
              +{p.slides.length - 6}
            </button>
          )}
        </div>

        <button className="sc-open-btn" onClick={() => onOpen(0)}>
          Open Presentation
        </button>
      </div>
    </article>
  )
}

function CoverPreview({ slide, color, title }) {
  if (slide.type === 'image') {
    return <img src={resolveAssetPath(slide.src)} alt={`${title} cover`} className="sc-cover-img" />
  }
  if (slide.type === 'embed') {
    return (
      <iframe
        src={slide.url}
        className="sc-cover-embed"
        title={`${title} preview`}
        frameBorder="0"
        tabIndex="-1"
      />
    )
  }
  return (
    <div className="sc-cover-ph" style={{ background: color }}>
      <span className="sc-cover-ph-title">{title}</span>
      <span className="sc-cover-ph-sub">{slide.label}</span>
    </div>
  )
}
