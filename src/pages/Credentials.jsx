import { Award, GraduationCap, MapPin, Presentation, Sparkles, Users } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { credentials } from '../data/credentialData'

// Icon for the pill, chosen from the entry's `type`. Anything not listed gets the award icon.
const TYPE_ICONS = [
  [/workshop|seminar|webinar|bootcamp/i, Presentation],
  [/training|course|program/i, GraduationCap],
  [/certif|licen/i, Award],
]
const iconForType = (type = '') => TYPE_ICONS.find(([pattern]) => pattern.test(type))?.[1] || Award

// Oldest first, so the line reads from the past toward what comes next. Array.sort is stable,
// so entries from the same year keep the order they have in the data file.
const timeline = [...credentials].sort((a, b) => (Number(a.year) || 0) - (Number(b.year) || 0))

export default function Credentials() {
  return (
    <>
      <section id="credentials" className="section-wrap content-section credentials-section">
        {/* Background decoration only: a faint dot matrix and one soft glow, like the other sections */}
        <div className="credentials-bg" aria-hidden="true">
          <span className="credentials-dots" />
          <span className="credentials-glow" />
        </div>

        <SectionHeading title="Credentials" />
        <p className="section-lead">Learning beyond the classroom, one experience at a time.</p>

        <ol className="timeline">
          {timeline.map((item) => {
            const TypeIcon = iconForType(item.type)
            return (
              <li className="timeline-item" key={`${item.type}-${item.name}`}>
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  {item.type && <p className="timeline-type"><TypeIcon size={13} strokeWidth={2} aria-hidden="true" />{item.type}</p>}
                  <h3>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer">
                        {item.name} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      item.name
                    )}
                  </h3>

                  {(item.host || item.venue) && (
                    <ul className="timeline-details">
                      {item.host && <li><Users size={14} strokeWidth={1.8} aria-hidden="true" /><span className="sr-only">Hosted by </span>{item.host}</li>}
                      {item.venue && <li><MapPin size={14} strokeWidth={1.8} aria-hidden="true" /><span className="sr-only">Venue: </span>{item.venue}</li>}
                    </ul>
                  )}

                  {item.description && <p className="timeline-desc">{item.description}</p>}
                </div>
              </li>
            )
          })}

          {/* Closing node: keeps the timeline open-ended and works even when the list is empty */}
          <li className="timeline-item timeline-item-next">
            <span className="timeline-year">Next</span>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-content">
              <h3><Sparkles size={18} strokeWidth={1.8} aria-hidden="true" />Eager to learn more</h3>
              <p className="timeline-desc">New certifications and experiences will be added here as they’re completed.</p>
            </div>
          </li>
        </ol>
      </section>

    </>
  )
}
