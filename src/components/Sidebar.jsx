import { useEffect, useState } from 'react'
import { Award, BriefcaseBusiness, CodeXml, House, Menu, UserRound } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import profileImage from '../image/michelle-bitalac.png'

export const navigationSections = [
  { id: 'home', label: 'Home', short: 'Home', icon: House },
  { id: 'about', label: 'About', short: 'About', icon: UserRound },
  { id: 'projects', label: 'Projects', short: 'Projects', icon: BriefcaseBusiness },
  { id: 'skills', label: 'Technical Skills', short: 'Skills', icon: CodeXml },
  { id: 'credentials', label: 'Credentials', short: 'Credentials', icon: Award },
]

// Edit these to match your details.
export const profile = {
  name: 'Michelle Bitalac',
  role: 'BSIT Student',
  resume: '/resume.pdf',
}

// size: 'sm' (36px), 'md' (44px, default) or 'lg' (80px)
export function Avatar({ size = 'md' }) {
  const sizeClass = size === 'sm' ? ' avatar-sm' : size === 'lg' ? ' avatar-lg' : ''
  return <img src={profileImage} alt="Michelle Bitalac" className={`avatar${sizeClass}`} />
}

// Live local time in the Philippines, with a softly pulsing dot. Also used in the mobile menu.
export function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(timer)
  }, [])

  const time = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Manila',
  }).format(now)

  return (
    <p className="local-time">
      <span className="local-time-dot" aria-hidden="true" />
      <span>Philippines</span>
      <span className="local-time-clock">{time}</span>
    </p>
  )
}

function Brand({ onNavigate }) {
  return (
    <a
      className="brand"
      href="#home"
      onClick={() => onNavigate('home')}
      aria-label={`${profile.name}, back to top`}
    >
      <Avatar />
      <span className="brand-text">
        <span className="brand-name">{profile.name}</span>
        <span className="brand-role">{profile.role}</span>
      </span>
    </a>
  )
}

export default function Sidebar({ active, onNavigate, isDark, onToggleTheme, isOpen, onToggleMenu }) {
  const activeIndex = navigationSections.findIndex(({ id }) => id === active)

  return (
    <>
      <aside id="tablet-sidebar" className={`sidebar${isOpen ? ' is-open' : ''}`}>
        <div className="side-profile">
          <div className="side-profile-header">
            <Brand onNavigate={onNavigate} />
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          </div>
        </div>

        {/* The highlight is one shared marker that glides to the current section (--i is its position). */}
        <nav className="side-nav" style={{ '--i': Math.max(activeIndex, 0) }} aria-label="Main navigation">
          <span className={`side-marker${activeIndex < 0 ? ' is-hidden' : ''}`} aria-hidden="true" />
          {navigationSections.map(({ id, label, icon: Icon }, index) => (
            <a
              key={id}
              href={`#${id}`}
              style={{ '--tablet-nav-index': index }}
              onClick={() => onNavigate(id)}
              className={active === id ? 'active' : ''}
              aria-current={active === id ? 'location' : undefined}
            >
              <Icon size={18} aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="side-bottom">
          <LocalTime />
          <div className="side-arches" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </aside>
      <button
        type="button"
        className={`tablet-sidebar-toggle${isOpen ? ' is-open' : ''}`}
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        aria-controls="tablet-sidebar"
        onClick={onToggleMenu}
      >
        <Menu size={21} strokeWidth={2} aria-hidden="true" />
      </button>
      {isOpen && <div className="tablet-sidebar-scrim" onClick={onToggleMenu} aria-hidden="true" />}
    </>
  )
}
