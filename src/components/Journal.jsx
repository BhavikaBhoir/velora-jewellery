import { motion } from 'framer-motion'
import Img from './Img'
import { Fade, Frame, Lines } from './Reveal'
import { TextLink } from './Button'
import { journal } from '../data/content'
import { EASE } from '../lib/motion'

const layouts = [
  { cls: 'j1', ratio: '4 / 5', sizes: '(min-width: 900px) 48vw, 92vw' },
  { cls: 'j2', ratio: '1 / 1', sizes: '(min-width: 900px) 30vw, 92vw' },
  { cls: 'j3', ratio: '5 / 4', sizes: '(min-width: 900px) 34vw, 92vw' },
]

function Story({ s, l }) {
  return (
    <motion.article className={`story ${l.cls}`} initial="rest" animate="rest" whileHover="hover" data-cursor>
      <div className="story__media" style={{ aspectRatio: l.ratio }}>
        <Frame parallax={5}>
          <motion.div className="story__zoom" variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }} transition={{ duration: 1.3, ease: EASE }}>
            <Img photo={s.photo} sizes={l.sizes} />
          </motion.div>
        </Frame>
      </div>
      <div className="story__body">
        <Fade as="p" className="label story__cat">{s.cat} <span>·</span> {s.read}</Fade>
        <motion.h3 className="display story__title" variants={{ rest: { x: 0 }, hover: { x: 10 } }} transition={{ duration: 0.8, ease: EASE }}>
          {s.title}
        </motion.h3>
        <Fade as="p" className="body" delay={0.1}>{s.text}</Fade>
        <Fade delay={0.15}><TextLink href="#journal" onClick={(e) => e.preventDefault()}>Read the story</TextLink></Fade>
      </div>
    </motion.article>
  )
}

export default function Journal() {
  return (
    <section className="journal" id="journal" aria-labelledby="journal-title">
      <header className="journal__head">
        <div>
          <Fade className="label"><b>06</b> The Journal</Fade>
          <Lines id="journal-title" className="display" ready="view" lines={['Stories from', <em key="e">the maison.</em>]} />
        </div>
        <Fade as="p" className="body journal__note">Considered writing on jewellery, craft and the art of keeping what matters.</Fade>
      </header>
      <div className="journal__grid">
        {journal.map((s, i) => <Story key={s.title} s={s} l={layouts[i]} />)}
      </div>
    </section>
  )
}
