import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolioData'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer id="footer" className="footer main-content">
      <div>
        <p className="footer-lead">Have a project in mind?</p>
        <h2>Let’s make<br />something <span className="footer-accent">useful.</span></h2>
      </div>
      <div className="footer-connect">
        <SocialLinks compact className="footer-socials" />
        <a href={`mailto:${profile.email}`} className="button button-dark">
          Say hello <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="footer-bottom">
        <span>Made with care by Michelle Bitalac</span>
        <span>© 2026</span>
      </div>
    </footer>
  )
}
