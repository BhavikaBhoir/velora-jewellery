import { motion } from 'framer-motion'
import { Fade, Lines, Rule } from './Reveal'
import { promises } from '../data/content'
import { EASE, VIEWPORT } from '../lib/motion'

function Row({ item, i }) {
  return (
    <motion.li
      className="promise__row"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, delay: i * 0.14, ease: EASE }}
    >
      <span className="promise__no">{item.no}</span>
      <h3 className="display promise__name">{item.title}</h3>
      <p className="body">{item.text}</p>
      <span className="promise__line" aria-hidden="true" />
      <svg className="promise__gem" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M6 4h12l4 5-10 11L2 9z M2 9h20 M9 4l-2 5 5 11 5-11-2-5" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" />
      </svg>
    </motion.li>
  )
}

export default function PromiseSection() {
  return (
    <section className="promise" aria-labelledby="promise-title">
      <div className="promise__intro">
        <Fade className="label"><b>05</b> The VÉLORA Promise</Fade>
        <Lines id="promise-title" className="display" ready="view" lines={['Three things', <em key="e">we never compromise.</em>]} />
        <Rule />
      </div>
      <ol className="promise__list">
        {promises.map((p, i) => <Row key={p.no} item={p} i={i} />)}
      </ol>
    </section>
  )
}
