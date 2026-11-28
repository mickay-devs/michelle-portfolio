import { useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar'
import MobileHeader from './components/MobileHeader'
import { navigationSections } from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import TechnicalSkills from './pages/TechnicalSkills'
import Projects from './pages/Projects'
import Credentials from './pages/Credentials'
import Footer from './components/Footer'

export default function App() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => localStorage.getItem('portfolio-theme') === 'dark')
  const themeTransitionTimer = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => {
    const root = document.documentElement
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.clearTimeout(themeTransitionTimer.current)
      root.classList.add('theme-transitioning')
      themeTransitionTimer.current = window.setTimeout(() => {
        root.classList.remove('theme-transitioning')
      }, 420)
    }
    setIsDark(current => !current)
  }

  useEffect(() => {
    const observedSections = navigationSections.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.42
      const current = observedSections.find(section => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= marker && bounds.bottom > marker
      })
      if (current) setActive(current.id)
    }
    const observer = new IntersectionObserver(updateActiveSection, { rootMargin: '-42% 0px -57% 0px', threshold: 0 })
    observedSections.forEach(section => observer.observe(section))
    updateActiveSection()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = document.querySelectorAll(
      '.content-section .section-heading, .content-section > .section-lead, .project-card-interactive, .skill-group, .timeline-item, .footer > *',
    )
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -6% 0px',
    })

    targets.forEach((target) => {
      target.classList.add('scroll-reveal')
      observer.observe(target)
    })

    return () => observer.disconnect()
  }, [])

  const navigate = id => {
    setActive(id)
    setMenuOpen(false)
  }

  return <>
    <Sidebar active={active} onNavigate={navigate} isDark={isDark} onToggleTheme={toggleTheme} />
    <MobileHeader isOpen={menuOpen} onToggle={() => setMenuOpen(open => !open)} onNavigate={navigate} active={active} isDark={isDark} onToggleTheme={toggleTheme} />
    <main className="main-content font-sans">
      <Home onNavigate={navigate} />
      <About onNavigate={navigate} active={active} />
      <Projects />
      <TechnicalSkills />
      <Credentials />
    </main>
    <Footer />
  </>
}
