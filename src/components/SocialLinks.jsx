import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'

export default function SocialLinks({ compact = false, className = '' }) {
  const links = [
    { name: 'GitHub', href: profile.github, Icon: Github },
    { name: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
    { name: 'Gmail', href: `mailto:${profile.email}`, Icon: Mail },
  ]

  return <div className={`${compact ? 'social-row' : 'social-list'} ${className}`.trim()}>
    {links.map(({ name, href, Icon }) => {
      const content = <><Icon size={18} aria-hidden="true" /><span className="social-tooltip" aria-hidden="true">{name}</span></>
      if (!href) return <span key={name} className="social-link-unavailable" aria-label={`${name} profile URL not configured`} title={`${name} profile URL not configured`}>{content}</span>
      return <a key={name} href={href} aria-label={name} title={name} {...(!href.startsWith('mailto:') ? { target: '_blank', rel: 'noreferrer' } : {})}>{content}</a>
    })}
  </div>
}
