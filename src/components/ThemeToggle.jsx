import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ isDark, onToggle }) {
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button type="button" className="icon-button" onClick={onToggle} aria-label={label} title={label}>
      {isDark
        ? <Sun className="theme-toggle-icon" size={18} aria-hidden="true" />
        : <Moon className="theme-toggle-icon" size={18} aria-hidden="true" />}
    </button>
  )
}
