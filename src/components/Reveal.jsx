import { useLayoutEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { EASE, VIEWPORT } from '../lib/motion'
import { gsap } from '../lib/gsap'

/** Masked line-by-line headline reveal. `lines` is an array of strings / nodes.
 *  `ready="view"` plays when the heading scrolls into view; a boolean plays when it flips true.
 *  (Observes the un-clipped wrapper — an element hidden by its own mask can never "intersect".) */
export function Lines({ lines, as: Tag = 'h2', className = '', delay = 0, stagger = 0.11, ready = true, id }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.25 })
  const show = ready === 'view' ? seen : ready
  return (
    <Tag className={className} id={id} ref={ref}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <motion.span
            className="line__inner"
            initial={reduce ? false : { y: '115%' }}
            animate={reduce ? undefined : { y: show ? '0%' : '115%' }}
            transition={{ duration: 1.15, delay: delay + i * stagger, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Simple fade + rise on entering the viewport. */
export function Fade({ children, delay = 0, y = 26, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

/** Thin gold rule that draws itself in. */
export function Rule({ className = '', delay = 0 }) {
  return (
    <motion.span
      className={`rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, delay, ease: EASE }}
      aria-hidden="true"
    />
  )
}

/**
 * Photograph frame: clip-path reveal (Framer) → scroll parallax (GSAP) → photo.
 * Each layer owns a single animation system so nothing fights over a transform.
 * The outer element is never clipped, so in-view detection always works.
 */
export function Frame({ children, className = '', parallax = 7, delay = 0, from = 'bottom', style }) {
  const reduce = useReducedMotion()
  const wrap = useRef(null)
  const inner = useRef(null)
  const seen = useInView(wrap, { once: true, amount: 0.15 })
  const hidden = from === 'left' ? 'inset(0 100% 0 0)' : from === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'

  useLayoutEffect(() => {
    if (!parallax) return undefined
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const small = window.matchMedia('(max-width: 768px)').matches
      const amt = small ? parallax * 0.5 : parallax
      gsap.fromTo(
        inner.current,
        { yPercent: -amt },
        {
          yPercent: amt,
          ease: 'none',
          scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [parallax])

  return (
    <div className={`frame ${className}`} style={style} ref={wrap}>
      <motion.div
        className="frame__clip"
        initial={reduce ? false : { clipPath: hidden }}
        animate={reduce ? undefined : { clipPath: seen ? 'inset(0 0 0 0)' : hidden }}
        transition={{ duration: 1.5, delay, ease: [0.77, 0, 0.18, 1] }}
      >
        <div ref={inner} className="frame__parallax">
          <motion.div
            className="frame__zoom"
            initial={reduce ? false : { scale: 1.28 }}
            animate={reduce ? undefined : { scale: seen ? 1 : 1.28 }}
            transition={{ duration: 2.2, delay, ease: EASE }}
          >
            {children}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
