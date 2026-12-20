import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import Img from './Img'
import Button from './Button'
import { Lines } from './Reveal'
import { goTo } from './Nav'
import { EASE, EASE_IN_OUT } from '../lib/motion'

export default function Hero({ ready }) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 900], [0, 140])
  const copyY = useTransform(scrollY, [0, 900], [0, -90])
  const fade = useTransform(scrollY, [0, 600], [1, 0.2])

  // gentle mouse parallax (desktop only)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(useTransform(mx, [-1, 1], [-16, 16]), { stiffness: 60, damping: 20 })
  const py = useSpring(useTransform(my, [-1, 1], [-10, 10]), { stiffness: 60, damping: 20 })
  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const move = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, mx, my])

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <motion.div
        className="hero__media"
        initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
        animate={ready ? { clipPath: 'inset(0% 0 0 0)' } : {}}
        transition={{ duration: 1.8, ease: EASE_IN_OUT }}
      >
        <motion.div className="hero__layer" style={{ x: px, y: py }}>
          <motion.div className="hero__layer" style={{ y: imgY }}>
            <motion.div
              className="hero__zoom"
              initial={reduce ? false : { scale: 1.22 }}
              animate={ready ? { scale: 1.02 } : {}}
              transition={{ duration: 5, ease: EASE }}
            >
              <Img photo="ringNoir" eager sizes="(min-width: 900px) 70vw, 100vw" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />

      <motion.div className="hero__copy" style={{ y: copyY, opacity: fade }}>
        <motion.div
          className="hero__campaign"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          <motion.i initial={{ scaleX: 0 }} animate={ready ? { scaleX: 1 } : {}} transition={{ duration: 1.4, delay: 0.6, ease: EASE }} />
          <span>Campaign Nº 07 — The Éternelle Edit</span>
        </motion.div>

        <h1 className="hero__title" aria-label="The art of eternal elegance.">
          <Lines as="span" ready={ready} delay={0.45} stagger={0.14} className="hero__lines" lines={[
            <span key="a" className="hero__small">The art of</span>,
            <span key="b">Eternal</span>,
            <em key="c">Elegance.</em>,
          ]} />
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, delay: 1.35, ease: EASE }}
        >
          An expression of timeless beauty, crafted to become part of your story.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 1.6, ease: EASE }}>
          <Button href="#collections" onClick={(e) => goTo(e, '#collections')}>Discover the collection</Button>
        </motion.div>
      </motion.div>

      <motion.p className="hero__side" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.8, duration: 1.2 }} aria-hidden="true">
        Fine Jewellery — Est. 2026
      </motion.p>
      <motion.p className="hero__plate" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.9, duration: 1.2 }}>
        <span>Plate 01</span> The Sol Ring, 18K gold &amp; natural diamond
      </motion.p>

      <motion.div className="hero__scroll" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 2.1, duration: 1 }} aria-hidden="true">
        <span>Scroll</span>
        <i />
      </motion.div>
    </section>
  )
}
