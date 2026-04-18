import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <p className="section-label">Say Hello</p>
        <h2 className="section-title contact-title">Let's Work Together</h2>
        <p className="contact-desc">
          Whether you need a research partner, a brand strategist, or just want to
          talk data — my inbox is open.
        </p>

        <a
          className="contact-email"
          href="mailto:sarahlee040611@ewha.ac.kr"
        >
          sarahlee040611@ewha.ac.kr
        </a>

        <div className="contact-links">
          <a
            className="contact-link"
            href="https://www.linkedin.com/in/hye-won-lee-27aab0330/"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
            </svg>
            LinkedIn
          </a>

          <a
            className="contact-link"
            href="mailto:sarahlee040611@ewha.ac.kr"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Email
          </a>

          <a
            className="contact-link phone"
            href="tel:+15127993003"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13 19.79 19.79 0 0 1 1.61 4.41 2 2 0 0 1 3.59 2.23h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.78a16 16 0 0 0 6.29 6.29l.87-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            +1 (512) 799-3003
          </a>
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 Hyewon Lee · Built with React</p>
      </footer>
    </section>
  )
}
