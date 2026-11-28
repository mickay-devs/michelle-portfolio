import { useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Avatar, navigationSections, profile, ResumeButton } from './Sidebar'
import ThemeToggle from './ThemeToggle'

export default function MobileHeader({ isOpen, onToggle, onNavigate, active, isDark, onToggleTheme }) {
  // While the menu is open: Escape closes it, and the page behind it doesn't scroll.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => { if (e.key === 'Escape') onToggle() }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onToggle])

  return (
    <header className="mobile-header">
      <a className="brand" href="#home" onClick={() => onNavigate('home')}>
        <Avatar size="sm" />
        <span className="brand-text">
          <span className="brand-name">{profile.name}</span>
          <span className="brand-role">{profile.role}</span>
        </span>
      </a>

      <div className="mobile-actions">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        <button
          type="button"
          className="icon-button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={onToggle}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <>
          {/* Tapping the dimmed page behind the menu closes it */}
          <div className="mobile-scrim" onClick={onToggle} aria-hidden="true" />

          <div id="mobile-menu" className="mobile-menu">
            <nav className="mobile-links" aria-label="Mobile navigation">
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

            <div className="mobile-menu-footer">
              <ResumeButton />
            </div>
          </div>
        </>
      )}
    </header>
  )
}
