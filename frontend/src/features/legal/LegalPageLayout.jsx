import { useEffect, useState, useRef, useContext } from 'react'
import { ViewContext } from '../../context/NavContext'
import Footer from '../../layout/Footer'
import '../../styles/legal.css'

export default function LegalPageLayout({ title, lastUpdated, intro, sections, children }) {
  const [, navigateTo] = useContext(ViewContext)
  const [activeSection, setActiveSection] = useState('')
  const [showBackTop, setShowBackTop] = useState(false)
  const [tocOpen, setTocOpen] = useState(false)
  const contentRef = useRef(null)

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
    document.body.classList.add('view-legal')
    return () => document.body.classList.remove('view-legal')
  }, [])

  // Intersection observer for active TOC highlighting
  useEffect(() => {
    if (!sections || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0 }
    )

    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  // Show/hide back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    setTocOpen(false)
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 50)
  }

  const handleBack = () => {
    navigateTo('landing')
  }

  return (
    <div className="legal-page">
      <div className="legal-container">
        {/* Desktop Sidebar TOC */}
        {sections && sections.length > 0 && (
          <aside className="legal-toc">
            <div className="legal-toc-title">On this page</div>
            <ul className="legal-toc-list">
              {sections.map((s) => (
                <li key={s.id} className="legal-toc-item">
                  <a
                    href={`#${s.id}`}
                    className={`legal-toc-link ${activeSection === s.id ? 'active' : ''}`}
                    onClick={(e) => { e.preventDefault(); scrollToSection(s.id) }}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Main Content */}
        <div className="legal-content" ref={contentRef}>
          {/* Breadcrumb */}
          <nav className="legal-breadcrumb">
            <a href="#" onClick={(e) => { e.preventDefault(); handleBack() }}>Home</a>
            <span className="legal-breadcrumb-sep">›</span>
            <span className="legal-breadcrumb-current">{title}</span>
          </nav>

          {/* Header */}
          <header className="legal-header">
            <h1 className="legal-title">{title}</h1>
            {lastUpdated && (
              <p className="legal-last-updated">Last updated: {lastUpdated}</p>
            )}
            {intro && <p className="legal-intro">{intro}</p>}
          </header>

          {/* Mobile TOC */}
          {sections && sections.length > 0 && (
            <div className="legal-toc-mobile">
              <button
                className={`legal-toc-mobile-btn ${tocOpen ? 'open' : ''}`}
                onClick={() => setTocOpen(!tocOpen)}
              >
                On this page
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {tocOpen && (
                <ul className="legal-toc-mobile-list">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={activeSection === s.id ? 'active' : ''}
                        onClick={(e) => { e.preventDefault(); scrollToSection(s.id) }}
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Content Sections (rendered by child page) */}
          {children}
        </div>
      </div>

      <Footer />

      {/* Back to Top */}
      <button
        className={`legal-back-top ${showBackTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </div>
  )
}
