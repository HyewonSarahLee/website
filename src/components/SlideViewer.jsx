import { useEffect, useCallback, useState } from 'react'
import { resolveAssetPath } from '../utils/assetPath'
import './SlideViewer.css'

export default function SlideViewer({ presentation, startIndex = 0, onClose }) {
  const [current, setCurrent] = useState(startIndex)
  const [thumbsOpen, setThumbsOpen] = useState(false)
  const slides = presentation.slides
  const total  = slides.length

  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total])
  const next = useCallback(() => setCurrent(c => (c + 1) % total),         [total])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape')     onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next, onClose])

  const slide = slides[current]

  return (
    <div className="sv-overlay" onClick={onClose}>
      <div className="sv-modal" onClick={e => e.stopPropagation()}>

        {/* Top bar */}
        <div className="sv-topbar">
          <div className="sv-meta">
            <span className="sv-category" style={{ color: presentation.color }}>
              {presentation.category}
            </span>
            <h2 className="sv-title">{presentation.title}</h2>
          </div>
          <div className="sv-controls">
            <span className="sv-counter">{current + 1} / {total}</span>
            <button
              className={`sv-thumb-toggle${thumbsOpen ? ' active' : ''}`}
              onClick={() => setThumbsOpen(o => !o)}
              title="Toggle thumbnails"
            >
              ⊞
            </button>
            <button className="sv-close" onClick={onClose} aria-label="Close">✕</button>
          </div>
        </div>

        {/* Main area */}
        <div className="sv-body">
          {/* Prev */}
          <button className="sv-arrow sv-prev" onClick={prev} aria-label="Previous slide">
            ‹
          </button>

          {/* Slide canvas */}
          <div className="sv-canvas">
            <SlideContent slide={slide} color={presentation.color} />
          </div>

          {/* Next */}
          <button className="sv-arrow sv-next" onClick={next} aria-label="Next slide">
            ›
          </button>
        </div>

        {/* Thumbnail strip */}
        {thumbsOpen && (
          <div className="sv-thumbs">
            {slides.map((s, i) => (
              <button
                key={i}
                className={`sv-thumb${i === current ? ' active' : ''}`}
                onClick={() => setCurrent(i)}
                style={{ '--accent': presentation.color }}
              >
                <ThumbContent slide={s} color={presentation.color} />
                <span className="sv-thumb-num">{i + 1}</span>
              </button>
            ))}
          </div>
        )}

        {/* Progress bar */}
        <div className="sv-progress-track">
          <div
            className="sv-progress-fill"
            style={{
              width: `${((current + 1) / total) * 100}%`,
              background: presentation.color,
            }}
          />
        </div>

      </div>
    </div>
  )
}

function SlideContent({ slide, color }) {
  if (slide.type === 'image') {
    return (
      <img
        src={resolveAssetPath(slide.src)}
        alt={slide.caption || `Slide`}
        className="sv-image"
        draggable={false}
      />
    )
  }

  if (slide.type === 'embed') {
    return (
      <iframe
        src={slide.url}
        className="sv-embed"
        title="Slide embed"
        allowFullScreen
        frameBorder="0"
      />
    )
  }

  // Placeholder
  return (
    <div className="sv-placeholder" style={{ '--color': color }}>
      <div className="sv-ph-num">{slide.index}</div>
      <p className="sv-ph-label">{slide.label}</p>
      <p className="sv-ph-hint">
        Replace this placeholder by exporting your PPT slides as images<br />
        and updating <code>src/data/presentations.js</code>
      </p>
    </div>
  )
}

function ThumbContent({ slide, color }) {
  if (slide.type === 'image') {
    return <img src={resolveAssetPath(slide.src)} alt="" className="sv-thumb-img" draggable={false} />
  }
  return (
    <div className="sv-thumb-ph" style={{ background: color }}>
      <span>{slide.index}</span>
    </div>
  )
}
