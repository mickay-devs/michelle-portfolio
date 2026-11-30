import { ArrowDown, Building2, Code2, Download, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import aboutImage from '../image/michelle-about.png'
import resumeFile from '../files/Bitalac-Resume.pdf'

// Quick facts above the buttons, each with its own icon.
const facts = [
  { icon: GraduationCap, label: 'Studying', value: 'BS Information Technology' },
  { icon: Code2, label: 'Major', value: 'Software Technologies' },
  { icon: Building2, label: 'School', value: 'West Visayas State University' },
  { icon: MapPin, label: 'Based in', value: 'Philippines' },
]

// `--i` sets the order of the gentle entrance animation (see About.css).
const rise = (i) => ({ '--i': i })

export default function About() {
  return (
    <section id="about" className="hero3 section-wrap">
      {/* Background decoration only: glows, a faint grid, orbit rings and a few small shapes */}
      <div className="hero3-bg" aria-hidden="true">
        <span className="hero3-lines" />
        <span className="hero3-glow hero3-glow-a" />
        <span className="hero3-glow hero3-glow-b" />
        <span className="hero3-orbit hero3-orbit-solid" />
        <span className="hero3-orbit hero3-orbit-dashed" />
        <span className="hero3-square" />
        <span className="hero3-plus hero3-plus-a" />
        <span className="hero3-plus hero3-plus-b" />
        <span className="hero3-dot hero3-dot-a" />
        <span className="hero3-dot hero3-dot-b" />
      </div>

      <div className="hero3-grid">
        <div className="hero3-copy">
          <div className="hero3-story">
          <h1 className="hero3-name hero3-rise" style={rise(0)}>
            <span className="hero3-hi">Hello! I am</span>
            <span className="hero3-name-line">
              <span className="hero3-accent">Michelle</span>
              <span className="hero3-accent">Bitalac</span>
            </span>
          </h1>

          {/* Nickname pill: hover it and the letters hop one after another */}
          {/* The entrance animation lives on this wrapper so it does not replay when the pill's hover animation ends */}
          <div className="hero3-nick-wrap hero3-rise" style={rise(1)}>
            <p className="hero3-nick">
              Call me
              <strong aria-label="Mickay">
                {[...'Mickay'].map((letter, i) => (
                  <span key={i} aria-hidden="true" style={{ '--i': i }}>{letter}</span>
                ))}
              </strong>
              <Sparkles className="hero3-nick-spark" size={18} strokeWidth={1.8} aria-hidden="true" />
            </p>
          </div>

          <p className="hero3-intro hero3-rise" style={rise(2)}>
            I’m a fourth-year IT student at West Visayas State University, interested in software development and
            web technologies. I enjoy turning ideas into software solutions and
            learning through hands-on projects.
          </p>
          </div>

          <ul className="hero3-facts hero3-rise" style={rise(3)}>
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <span className="hero3-fact-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.7} /></span>
                <span>
                  <span className="hero3-fact-label">{label}</span>
                  <span className="hero3-fact-value">{value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="hero3-actions hero3-rise" style={rise(4)}>
            <a className="button button-dark" href="#footer"><ArrowDown size={16} aria-hidden="true" />Get in Touch</a>
            <a className="hero3-link" href={resumeFile} download="Bitalac-Resume.pdf"><Download size={16} aria-hidden="true" />Download Resume</a>
          </div>
        </div>

        <div className="hero3-photo hero3-rise" style={rise(1)}>
          <span className="hero3-photo-dots" aria-hidden="true" />
          <div className="hero3-photo-frame">
            <img src={aboutImage} alt="Portrait of Michelle D. Bitalac" />
          </div>
        </div>
      </div>

    </section>
  )
}
