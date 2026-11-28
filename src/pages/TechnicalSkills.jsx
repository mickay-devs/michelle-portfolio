import { Brain, Code2, Database, Globe, Layers, Palette, Sparkles, Wrench } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { skillGroups } from '../data/portfolioData'

// Picks an icon from the group's title, so new groups get a sensible icon without any extra setup.
const ICON_RULES = [
  [/language|program|\bcode\b/i, Code2],
  [/framework|librar|stack/i, Layers],
  [/database|\bdata\b|sql/i, Database],
  [/\bai\b|machine|learning|deep|\bml\b/i, Brain],
  [/design|\bui\b|\bux\b|creative|graphic/i, Palette],
  [/web|front|back|cloud|server/i, Globe],
  [/tool|platform|dev ?ops|version|software/i, Wrench],
]
const iconForGroup = (title) => ICON_RULES.find(([pattern]) => pattern.test(title))?.[1] || Sparkles

export default function TechnicalSkills() {
  return (
    <section id="skills" className="section-wrap content-section skills-section">
      {/* Background decoration only: a faint dot matrix and two soft glows (mirrors Projects) */}
      <div className="skills-bg" aria-hidden="true">
        <span className="skills-dots" />
        <span className="skills-glow skills-glow-a" />
        <span className="skills-glow skills-glow-b" />
      </div>

      <div className="skills-heading-row">
        <SectionHeading title="Technical Skills" />
      </div>
      <p className="section-lead">
        Tools and technologies I’ve explored through coursework, projects, and independent learning.
      </p>

      <div className="skill-groups">
        {skillGroups.map((group) => {
          const Icon = iconForGroup(group.title)
          return (
            <div className="skill-group" key={group.title}>
              <div className="skill-group-head">
                <span className="skill-group-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.6} /></span>
                <div>
                  <h3>{group.title}</h3>
                  <p className="skill-group-count">{group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}</p>
                </div>
              </div>
              <ul className="skill-tile-grid">
                {group.skills.map((skill) => <SkillCard skill={skill} key={skill.name} />)}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
