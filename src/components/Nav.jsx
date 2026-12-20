import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { navLinks } from '../data/content'
import { EASE, EASE_IN_OUT } from '../lib/motion'

export function goTo(e, href, after) {
  if (e) e.preventDefault()
  const el = href === '#top' ? document.body : document.querySelector(href)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (href === '#top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  else el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', href === '#top' ? window.location.pathname : href)
  after?.()
}

export default function Nav({ ready, bag, items = [], onRemoveItem, onChangeQty }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [bagOpen, setBagOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [ready])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); setBagOpen(false) } }
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.documentElement.classList.remove('menu-open') }
  }, [open])

  return (
    <>
      <motion.header
        className={`nav ${solid ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
      >
        <a className="nav__mark" href="#top" onClick={(e) => goTo(e, '#top', () => setOpen(false))} aria-label="VÉLORA — back to top">
          VÉLORA
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)} className={active === l.href.slice(1) ? 'is-active' : ''}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <button className="nav__bag" aria-label={`Shopping bag, ${bag} items`} aria-expanded={bagOpen} onClick={() => setBagOpen(true)}>
            <ShoppingBag size={18} strokeWidth={1.2} />
            <AnimatePresence mode="popLayout">
              {bag > 0 && (
                <motion.span
                  key={bag}
                  className="nav__count"
                  initial={{ y: 8, opacity: 0, scale: 0.6 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {bag}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span /><span />
          </button>
        </div>
      </motion.header>


      <AnimatePresence>
        {bagOpen && (
          <>
            <motion.button className="bag-backdrop" aria-label="Close shopping bag" onClick={() => setBagOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside className="bag-drawer" role="dialog" aria-modal="true" aria-label="Your shopping bag" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.65, ease: EASE_IN_OUT }}>
              <div className="bag-drawer__head">
                <div><span className="label">VÉLORA / YOUR SELECTION</span><h2 className="display">Your Bag <em>({bag})</em></h2></div>
                <button className="bag-drawer__close" onClick={() => setBagOpen(false)} aria-label="Close bag"><X size={20} strokeWidth={1.2} /></button>
              </div>
              {items.length === 0 ? (
                <div className="bag-empty"><ShoppingBag size={30} strokeWidth={1} /><p className="display">A little room for something beautiful.</p><span className="body">Your bag is currently empty.</span><button className="bag-continue" onClick={() => setBagOpen(false)}>Continue exploring <span>↗</span></button></div>
              ) : (
                <>
                  <div className="bag-items">
                    {items.map(item => <article className="bag-item" key={item.id}>
                      <div className="bag-item__thumb"><img src={item.image} alt="" /></div>
                      <div className="bag-item__info"><h3>{item.name}</h3><p>{item.meta}</p><strong>{item.price}</strong>
                        <div className="bag-item__actions"><div className="bag-qty"><button onClick={() => onChangeQty(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.qty}</span><button onClick={() => onChangeQty(item.id, 1)} aria-label="Increase quantity">+</button></div><button className="bag-remove" onClick={() => onRemoveItem(item.id)}>Remove</button></div>
                      </div>
                    </article>)}
                  </div>
                  <div className="bag-summary"><div><span>Subtotal</span><strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(items.reduce((sum, item) => sum + Number(item.price.replace(/[^0-9.]/g, '')) * item.qty, 0))}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="bag-checkout" onClick={() => setBagOpen(false)}>Continue to checkout <span>↗</span></button></div>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.7, ease: EASE_IN_OUT } }}
            transition={{ duration: 0.9, ease: EASE_IN_OUT }}
          >
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map((l, i) => (
                  <li key={l.href}>
                    <span className="line">
                      <motion.a
                        className="line__inner"
                        href={l.href}
                        onClick={(e) => goTo(e, l.href, () => setOpen(false))}
                        initial={{ y: '115%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '115%' }}
                        transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease: EASE }}
                      >
                        <em>0{i + 1}</em>{l.label}
                      </motion.a>
                    </span>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.p className="menu__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
              Objects to treasure. Stories to keep.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
