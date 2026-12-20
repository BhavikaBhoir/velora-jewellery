import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform, useReducedMotion } from 'framer-motion'
import { EASE, EASE_IN_OUT } from '../lib/motion'
import { IMG_BASE, photos } from '../data/content'

/**
 * Branded entrance. The gold line is driven by REAL readiness
 * (fonts, window load, hero photograph), never a timer.
 * A 4s safety cap means a slow network can never trap the visitor.
 */
export default function Preloader({ onLift, onDone }) {
  const reduce = useReducedMotion()
  const progress = useMotionValue(0)
  const scaleX = useTransform(progress, (v) => v)
  const pct = useTransform(progress, (v) => String(Math.round(v * 100)).padStart(3, '0'))
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    let done = 0
    const total = 3
    const step = () => {
      done += 1
      animate(progress, done / total, { duration: 0.7, ease: EASE })
    }
    const once = (p) => {
      let fired = false
      return p.then(() => { if (!fired) { fired = true; step() } })
    }

    const fonts = once((document.fonts?.ready ?? Promise.resolve()).catch(() => {}))
    const load = once(
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((r) => window.addEventListener('load', r, { once: true })),
    )
    const hero = once(
      new Promise((resolve) => {
        const img = new Image()
        img.onload = img.onerror = resolve
        img.src = `${IMG_BASE}${photos.ringNoir.id}?auto=format&fit=max&w=1800&q=80`
      }),
    )

    const cap = new Promise((r) => setTimeout(r, 4000))
    Promise.race([Promise.all([fonts, load, hero]), cap]).then(() => {
      animate(progress, 1, { duration: 0.5, ease: EASE }).then(() => { setLeaving(true); onLift?.() })
    })
  }, [progress, onLift])

  return (
    <motion.div
      className="preloader"
      initial={false}
      animate={leaving ? { clipPath: 'inset(0 0 100% 0)' } : { clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: reduce ? 0.01 : 1.1, ease: EASE_IN_OUT, delay: 0.15 }}
      onAnimationComplete={() => leaving && onDone()}
      role="status"
      aria-live="polite"
      aria-label="Loading VÉLORA"
    >
      <motion.div
        className="preloader__inner"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={leaving ? { opacity: 0, scale: 1.04, y: -16 } : { opacity: 1, scale: 1 }}
        transition={{ duration: leaving ? 0.7 : 1.4, ease: EASE }}
      >
        <p className="preloader__label">Maison de haute joaillerie</p>
        <h1 className="preloader__mark">VÉLORA</h1>
        <div className="preloader__bar" aria-hidden="true">
          <motion.span style={{ scaleX }} />
        </div>
        <motion.span className="preloader__pct" aria-hidden="true">{pct}</motion.span>
      </motion.div>
    </motion.div>
  )
}
