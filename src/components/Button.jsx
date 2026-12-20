import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

/** Gold-outline CTA with a fill sweep and a nudging arrow. */
export default function Button({ href, children, onClick, variant = 'solid', ...rest }) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className={`btn btn--${variant}`}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      initial="rest"
      animate="rest"
      {...rest}
    >
      <span className="btn__label">{children}</span>
      <motion.span className="btn__arrow" variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }} transition={{ duration: 0.4 }}>
        <ArrowUpRight size={15} strokeWidth={1.4} />
      </motion.span>
    </motion.a>
  )
}

/** Minimal text link with an animated gold underline. */
export function TextLink({ href, children, onClick }) {
  return (
    <motion.a href={href} onClick={onClick} className="tlink" initial="rest" animate="rest" whileHover="hover">
      <span>{children}</span>
      <motion.span className="tlink__arrow" variants={{ rest: { x: 0, y: 0 }, hover: { x: 4, y: -4 } }} transition={{ duration: 0.4 }}>
        <ArrowUpRight size={14} strokeWidth={1.4} />
      </motion.span>
      <motion.i className="tlink__line" variants={{ rest: { scaleX: 0.28 }, hover: { scaleX: 1 } }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
    </motion.a>
  )
}
