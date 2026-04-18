import { useEffect, useRef } from 'react'
import './Hero.css'

const words = ['Marketing Researcher', 'Data Analyst', 'Brand Strategist', 'Content Creator']

export default function Hero() {
  const wordRef  = useRef(null)
  const indexRef = useRef(0)

  useEffect(() => {
    const el = wordRef.current
    if (!el) return

    const cycle = () => {
      el.classList.add('fade-out')
      setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % words.length
        el.textContent = words[indexRef.current]
        el.classList.remove('fade-out')
      }, 400)
    }

    const id = setInterval(cycle, 2800)
    return () => clearInterval(id)
  }, [])

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="grid-lines" />
      </div>

      <div className="hero-content container">
        <p className="hero-eyebrow">Hello, I'm</p>
        <h1 className="hero-name">Hyewon Lee</h1>
        <div className="hero-role">
          <span ref={wordRef}>{words[0]}</span>
        </div>
        <p className="hero-bio">
          Marketing researcher &amp; analytics student bridging data insight with
          compelling brand storytelling. Currently at Ewha Woman's University
          and UT Austin.
        </p>

        <div className="hero-ctas">
          <button className="btn-primary" onClick={() => scrollTo('projects')}>
            View My Work
          </button>
          <button className="btn-outline" onClick={() => scrollTo('contact')}>
            Get In Touch
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">3</span>
            <span className="stat-label">Research Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">17K+</span>
            <span className="stat-label">Posts Analyzed</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">30K+</span>
            <span className="stat-label">Audience Reached</span>
          </div>
        </div>
      </div>

      <button className="scroll-hint" onClick={() => scrollTo('about')} aria-label="Scroll down">
        <span className="scroll-arrow" />
      </button>
    </section>
  )
}
