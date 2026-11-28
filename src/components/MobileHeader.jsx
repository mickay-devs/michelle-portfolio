import { useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Avatar, LocalTime, navigationSections, profile } from './Sidebar'
import ThemeToggle from './ThemeToggle'

export default function MobileHeader({ isOpen, onToggle, onNavigate, active, isDark, onToggleTheme }) {
  const activeIndex = navigationSections.findIndex(({ id }) => id === active)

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
        {/* Both icons are always present; CSS morphs one into the other when aria-expanded changes */}
        <button
          type="button"
          className="icon-button menu-toggle"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={onToggle}
        >
          <Menu className="icon-open" size={20} aria-hidden="true" />
          <X className="icon-close" size={20} aria-hidden="true" />
        </button>
      </div>

      {isOpen && (
        <>
          {/* Tapping the dimmed page behind the menu closes it */}
          <div className="mobile-scrim" onClick={onToggle} aria-hidden="true" />

          <div id="mobile-menu" className="mobile-menu">
            <nav className="mobile-links" style={{ '--i': Math.max(activeIndex, 0) }} aria-label="Mobile navigation">
              <span className={`mobile-marker${activeIndex < 0 ? ' is-hidden' : ''}`} aria-hidden="true" />
              {navigationSections.map(({ id, label, icon: Icon }, index) => (
                <a
                  key={id}
                  href={`#${id}`}
                  style={{ '--n': index }}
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
              <LocalTime />
            </div>
          </div>
        </>
      )}
    </header>
  )
}