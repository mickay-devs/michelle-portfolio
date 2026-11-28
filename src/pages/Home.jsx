import { ArrowUpRight, Braces, BriefcaseBusiness, CircleHelp, CodeXml, Lightbulb, Sparkles, UserRound } from 'lucide-react'

// `--i` sets the order of the gentle entrance animation (see Home.css).
const rise = (i) => ({ '--i': i })

export default function Home({ onNavigate }) {
  return (
    <section id="home" className="home-page section-wrap">
      {/* Background decoration only: grid, glows, orbit rings and floating glyphs */}
      <div className="home-bg" aria-hidden="true">
        <span className="home-lines" />
        <span className="home-glow home-glow-a" />
        <span className="home-glow home-glow-b" />
        <span className="home-glow home-glow-c" />
        <span className="home-ring home-ring-1" />
        <span className="home-ring home-ring-2" />
        <span className="home-ring home-ring-3" />
        <span className="home-glyph home-glyph-1">?</span>
        <span className="home-glyph home-glyph-2">✦</span>
        <span className="home-glyph home-glyph-3">{'{ }'}</span>
        <span className="home-glyph home-glyph-4">{'</>'}</span>
        <span className="home-plus home-plus-a" />
        <span className="home-plus home-plus-b" />
        <span className="home-dot home-dot-a" />
        <span className="home-dot home-dot-b" />
      </div>

      <div className="home-center">
        <h1 className="home-title home-rise" style={rise(0)}>
          <span className="home-word">
            curiosity.
            <CircleHelp className="home-word-icon home-word-icon-a" size={32} aria-hidden="true" />
            <CircleHelp className="home-word-icon home-word-icon-b" size={24} aria-hidden="true" />
            <CircleHelp className="home-word-icon home-word-icon-c" size={20} aria-hidden="true" />
          </span>
          <span className="home-word home-title-accent">
            creativity.
            <Sparkles className="home-word-icon home-word-icon-a" size={28} aria-hidden="true" />
            <Lightbulb className="home-word-icon home-word-icon-b" size={30} aria-hidden="true" />
            <Sparkles className="home-word-icon home-word-icon-c" size={20} aria-hidden="true" />
          </span>
          <span className="home-word">
            code.
            <CodeXml className="home-word-icon home-word-icon-a" size={30} aria-hidden="true" />
            <Braces className="home-word-icon home-word-icon-b" size={24} aria-hidden="true" />
          </span>
        </h1>

        <p className="home-sub home-rise" style={rise(1)}>
          Where questions turn into projects, and projects turn into solutions.
        </p>

        <div className="home-actions home-rise" style={rise(2)}>
          <a className="button button-dark" href="#about" onClick={() => onNavigate('about')}>
            <UserRound size={16} aria-hidden="true" />About Me
          </a>
          <a className="hero3-link" href="#projects" onClick={() => onNavigate('projects')}>
            <BriefcaseBusiness size={16} aria-hidden="true" />See My Works<ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
