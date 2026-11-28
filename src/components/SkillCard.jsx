export default function SkillCard({ skill }) {
  return <li className="skill-tile" tabIndex="0" aria-label={skill.detail ? `${skill.name}: ${skill.detail}` : skill.name}>
    <span className="skill-name">{skill.name}</span>
    {skill.detail && <span className="skill-detail">{skill.detail}</span>}
  </li>
}
