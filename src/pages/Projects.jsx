import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BedDouble, Bone, BookOpen, Building2, CalendarDays,
  Check, CircleDot, Code2, Cpu, FileText, Headphones, Image as ImageIcon, Info, Layers,
  ListChecks, Palette, ShoppingCart, Sprout, User, X,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projectData'

// Keeps the pointer position on the card so the CSS spotlight can follow it.
const trackPointer = (event) => {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`)
}

// 4 per page makes a clean 2 x 2 grid on desktop.
const PAGE_SIZE = 4

// When the last page has an odd number of cards, add a dashed "coming soon" card so the 2-column grid stays balanced.
const SHOW_PLACEHOLDER = true

/* ---------- Project icons ---------- */
const PROJECT_ICONS = {
  OsteoGrade: Bone,
  'Chick En Kiosk System': ShoppingCart,
  'CTRL + Room': BedDouble,
  DyslexiLearn: BookOpen,
  MindSync: Headphones,
  PhytoSan: Sprout,
}

const iconForProject = (project) => PROJECT_ICONS[project.title] || Layers

// `category` can be a list (["Collaborative Project", "UI/UX"]) or a single string; each entry is shown on its own.
const kindsOf = (project) => (Array.isArray(project.category) ? project.category : project.category ? [project.category] : [])

// "OsteoGrade" -> "OG", "Campus Connect" -> "CC"
const initialsOf = (name) =>
  name.replace(/([a-z])([A-Z])/g, '$1 $2').split(/\s+/).filter(Boolean).map((word) => word[0]).join('').slice(0, 2).toUpperCase()

/* ---------- Small pieces ---------- */
function Brand({ project }) {
  if (project.logo) {
    return (
      <div className="project-logo project-logo-image" aria-hidden="true">
        <img src={project.logo} alt="" />
      </div>
    )
  }
  const Icon = iconForProject(project)
  return (
    <div className="project-logo" aria-hidden="true">
      <Icon size={18} strokeWidth={1.6} />
      <span>{initialsOf(project.brandName || project.title)}</span>
    </div>
  )
}

// Cover picture, or when there isn't one, the project icon inside soft concentric rings.
function Cover({ project, size = 36 }) {
  if (project.image) return <img src={project.image} alt="" loading="lazy" />
  const Icon = iconForProject(project)
  return (
    <span className="project-art" aria-hidden="true">
      <Icon size={size} strokeWidth={1.4} />
    </span>
  )
}

// Each category gets its own text pill, e.g. "Collaborative Project" and "UI/UX".
function Kinds({ project }) {
  const kinds = kindsOf(project)
  if (!kinds.length) return null
  return (
    <ul className="project-kinds">
      {kinds.map((kind) => <li key={kind}>{kind}</li>)}
    </ul>
  )
}

function ChipList({ items }) {
  return (
    <ul className="project-tech">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  )
}

// Contributions read better as a checklist than as chips.
function CheckList({ items }) {
  return (
    <ul className="project-checks">
      {items.map((item) => (
        <li key={item}>
          <span className="project-check-icon" aria-hidden="true"><Check size={13} strokeWidth={2.5} /></span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Section label: icon tile, label, then a hairline that runs to the edge.
function ModalHeading({ icon: Icon, children }) {
  return (
    <h3>
      <span className="project-h-icon" aria-hidden="true"><Icon size={16} strokeWidth={1.8} /></span>
      {children}
    </h3>
  )
}

// Animated repository button. Hover: the fill sweeps across, a shine passes over it, the icon tilts and the label
// rolls to "Open repository". Click: a ripple spreads from the pointer, the arrow launches out of the button and
// the label rolls to "Opening…". All of the motion lives in Project.css; this only tracks the click.
function ExploreCodeButton({ href, title }) {
  const isDesignLink = ['MindSync', 'PhytoSan', 'DyslexiLearn'].includes(title)
  const exploreLabel = isDesignLink ? 'Explore Design' : 'Explore Code'
  const openLabel = isDesignLink ? 'Open Figma' : 'Open repository'
  const [clicks, setClicks] = useState(0) // changes on every click so the ripple element is replaced and replays
  const [launched, setLaunched] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleClick = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    // Keyboard activation has no pointer position (detail is 0), so the ripple starts from the centre instead
    const fromKeyboard = event.detail === 0
    event.currentTarget.style.setProperty('--rx', `${fromKeyboard ? box.width / 2 : event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--ry', `${fromKeyboard ? box.height / 2 : event.clientY - box.top}px`)
    setClicks((count) => count + 1)
    setLaunched(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setLaunched(false), 1600)
  }

  return (
    <a
      className={`project-repository${launched ? ' is-launched' : ''}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${exploreLabel} for ${title} (opens in a new tab)`}
      onClick={handleClick}
    >
      <span className="explore-fill" aria-hidden="true" />
      {clicks > 0 && <span key={clicks} className="explore-ripple" aria-hidden="true" />}
      <span className="explore-icon" aria-hidden="true">
        {isDesignLink ? <Palette size={16} strokeWidth={2} /> : <Code2 size={16} strokeWidth={2} />}
      </span>
      <span className="explore-label" aria-hidden="true">
        <span className="explore-roll">
          <span>{exploreLabel}</span>
          <span>{openLabel}</span>
          <span>Opening…</span>
        </span>
      </span>
      <span className="explore-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
    </a>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [page, setPage] = useState(0)
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null) // remembers which card opened the dialog so focus can return to it

  const pageCount = Math.max(1, Math.ceil(projects.length / PAGE_SIZE))
  const visibleProjects = projects.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)
  const needsPlaceholder = SHOW_PLACEHOLDER && page === pageCount - 1 && visibleProjects.length % 2 === 1

  const open = (project, event) => {
    triggerRef.current = event.currentTarget
    setSelectedProject(project)
  }
  const close = () => setSelectedProject(null)

  useEffect(() => {
    if (!selectedProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    const trigger = triggerRef.current
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      trigger?.focus()
    }
  }, [selectedProject])

  // Modal content, worked out once so empty sections simply don't render
  const p = selectedProject
  const facts = p
    ? [
        { label: 'Institution', value: p.institution, icon: Building2 },
        { label: 'Year', value: p.year, icon: CalendarDays },
        { label: 'Status', value: p.status, icon: CircleDot },
      ].filter((fact) => fact.value)
    : []
  const hasMain = !!p && !!(p.description || p.role || p.contributions?.length || p.repository)
  const hasAside = !!p && !!(facts.length || p.technologies?.length || p.repository)

  return (
    <section id="projects" className="section-wrap content-section project-section">
      {/* Background decoration only: a faint dot matrix and two soft glows */}
      <div className="project-bg" aria-hidden="true">
        <span className="project-dots" />
        <span className="project-glow project-glow-a" />
        <span className="project-glow project-glow-b" />
      </div>

      <div className="project-heading-row">
        <SectionHeading title="Projects" />
        {pageCount > 1 && (
          <div className="project-pagination" role="group" aria-label="Project pages">
            <span aria-live="polite">{page + 1} / {pageCount}</span>
            <button type="button" aria-label="Previous projects" disabled={page === 0} onClick={() => setPage((current) => Math.max(0, current - 1))}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next projects" disabled={page >= pageCount - 1} onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <p className="section-lead">A work in progress, shaped by curiosity and collaboration.</p>

      {/* key={page} replays the entrance animation whenever the page changes */}
      <div className="project-list" key={page}>
        {visibleProjects.map((project, n) => (
          <article className="project-card project-card-interactive" key={project.title} onPointerMove={trackPointer}>
            <div className="project-visual">
              <Cover project={project} />
              <span className="project-index" aria-hidden="true">{String(page * PAGE_SIZE + n + 1).padStart(2, '0')}</span>

              {/* Hover / focus: the project's categories and a short description */}
              <div className="project-hover-description" aria-hidden="true">
                <Kinds project={project} />
                <p>{project.shortDescription || project.description}</p>
              </div>
            </div>

            {/* At rest: logo, app name, year and status, and an arrow that shows the card opens */}
            <div className="project-body">
              <Brand project={project} />
              <div className="project-title-block">
                <h3>
                  {/* The button's ::after stretches over the whole card, so the card is one click target */}
                  <button type="button" className="project-open" aria-haspopup="dialog" onClick={(event) => open(project, event)}>
                    {project.title}
                  </button>
                </h3>
                {(project.year || project.status) && (
                  <p className="project-meta">
                    {project.year && <span><CalendarDays size={13} aria-hidden="true" />{project.year}</span>}
                    {project.status && <span><CircleDot size={13} aria-hidden="true" />{project.status}</span>}
                  </p>
                )}
              </div>
              <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </div>
          </article>
        ))}

        {needsPlaceholder && (
          <article className="project-card project-card-empty">
            <div className="project-visual">
              <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div className="project-body">
              <h3>More coming soon</h3>
            </div>
          </article>
        )}
      </div>

      {p && createPortal(
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}
        >
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button
              ref={closeButtonRef}
              className="project-modal-close"
              type="button"
              aria-label="Close project details"
              onClick={close}
            >
              <X size={20} aria-hidden="true" />
            </button>

            {/* Cover fades into the page; the logo sits across its lower edge */}
            <div className="project-modal-cover">
              <Cover project={p} size={44} />
            </div>

            <div className="project-modal-content">
              <header className="project-modal-header">
                <Brand project={p} />
                <h2 id="project-modal-title">{p.title}</h2>
                {p.brandName && <p className="project-brandline">{p.brandName}</p>}
                <Kinds project={p} />
              </header>

              {p.appTitle && <p className="project-modal-lead">{p.appTitle}</p>}

              {/* Main column: the story. Side column: the facts. Stacks on small screens. */}
              <div className={`project-modal-grid${hasMain && hasAside ? '' : ' project-modal-grid-single'}`}>
                {hasMain && (
                  <div className="project-modal-main">
                    {p.repository && <ExploreCodeButton href={p.repository} title={p.title} />}

                    {p.description && (
                      <section className="project-modal-section">
                        <ModalHeading icon={FileText}>Overview</ModalHeading>
                        <p className="project-modal-description">{p.description}</p>
                      </section>
                    )}

                    {p.role && (
                      <section className="project-modal-section">
                        <ModalHeading icon={User}>Role</ModalHeading>
                        <p className="project-modal-description">{p.role}</p>
                      </section>
                    )}

                    {p.contributions?.length > 0 && (
                      <section className="project-modal-section">
                        <ModalHeading icon={ListChecks}>Contributions</ModalHeading>
                        <CheckList items={p.contributions} />
                      </section>
                    )}
                  </div>
                )}

                {hasAside && (
                  <aside className="project-modal-aside">
                    {facts.length > 0 && (
                      <section className="project-modal-section">
                        <ModalHeading icon={Info}>Details</ModalHeading>
                        <dl className="project-modal-facts">
                          {facts.map(({ label, value, icon: Icon }) => (
                            <div key={label}>
                              <dt><Icon size={14} strokeWidth={1.8} aria-hidden="true" />{label}</dt>
                              <dd>{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </section>
                    )}

                    {p.technologies?.length > 0 && (
                      <section className="project-modal-section">
                        <ModalHeading icon={Cpu}>Technology</ModalHeading>
                        <ChipList items={p.technologies} />
                      </section>
                    )}

                  </aside>
                )}
              </div>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </section>
  )
}
