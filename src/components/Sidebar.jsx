import { Award, BriefcaseBusiness, CodeXml, Download, House, UserRound } from 'lucide-react'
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

// Circular download button, shared with the mobile header.
export function ResumeButton() {
  return (
    <a
      className="icon-button icon-button-solid"
      href={profile.resume}
      download
      aria-label="Download résumé"
      title="Download résumé"
    >
      <Download size={18} aria-hidden="true" />
    </a>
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

export default function Sidebar({ active, onNavigate, isDark, onToggleTheme }) {
  return (
    <aside className="sidebar">
      <div className="side-profile">
        <div className="side-profile-header">
          <Brand onNavigate={onNavigate} />
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
      </div>

      <nav className="side-nav" aria-label="Main navigation">
        {navigationSections.map(({ id, label, icon: Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => onNavigate(id)}
            className={active === id ? 'active' : ''}
            aria-current={active === id ? 'location' : undefined}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}
