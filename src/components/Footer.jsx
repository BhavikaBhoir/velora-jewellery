import { navLinks, footerCollections } from '../data/content'
import { goTo } from './Nav'
import { Rule } from './Reveal'

const Instagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </svg>
)
const Pinterest = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M11 8.2c2.6-.8 4.6.7 4.3 3-.3 2.2-1.9 3.6-3.5 3.2-.8-.2-1.2-.8-1.1-1.4M10.6 13.2 9.4 18M10 11.3c-.1-1 .3-2.2 1-3.1" />
  </svg>
)

export default function Footer() {
  return (
    <footer className="footer">
      <Rule />
      <div className="footer__grid">
        <div className="footer__brand">
          <a className="footer__mark" href="#top" onClick={(e) => goTo(e, '#top')}>VÉLORA</a>
          <p>A contemporary maison of fine jewellery. Objects to treasure, stories to keep, made slowly and meant to be inherited.</p>
          <div className="footer__social">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener" aria-label="VÉLORA on Instagram"><Instagram /></a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer noopener" aria-label="VÉLORA on Pinterest"><Pinterest /></a>
          </div>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h2 className="label">Explore</h2>
          {navLinks.map((l) => <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)}>{l.label}</a>)}
        </nav>

        <div className="footer__col">
          <h2 className="label">Collections</h2>
          {footerCollections.map((c) => <a key={c} href="#collections" onClick={(e) => goTo(e, '#collections')}>{c}</a>)}
        </div>

        <div className="footer__col">
          <h2 className="label">Contact</h2>
          <a href="mailto:hello@velora.example">hello@velora.example</a>
          <a href="tel:+000000000">By appointment</a>
          <span>Mon – Sat · 10:00 – 18:00</span>
        </div>
      </div>

      <p className="footer__giant" aria-hidden="true">VÉLORA</p>

      <div className="footer__base">
        <span>© 2026 VÉLORA Maison. All rights reserved.</span>
        <a href="#top" onClick={(e) => goTo(e, '#top')}>Back to top ↑</a>
      </div>
    </footer>
  )
}
