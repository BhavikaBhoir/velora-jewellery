import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Img from './Img'
import { Fade, Frame, Lines } from './Reveal'
import { TextLink } from './Button'
import { collections, photos, IMG_BASE } from '../data/content'
import { EASE } from '../lib/motion'

/* Each collection gets its own composition (size, side, crop) — never four identical cards. */
const layouts = [
  { cls: 'c1', ratio: '4 / 5', sizes: '(min-width: 900px) 55vw, 92vw', focus: '55% 55%' },
  { cls: 'c2', ratio: '1 / 1', sizes: '(min-width: 900px) 42vw, 92vw', focus: '42% 60%' },
  { cls: 'c3', ratio: '3 / 4', sizes: '(min-width: 900px) 32vw, 80vw', focus: '50% 25%' },
  { cls: 'c4', ratio: '21 / 9', sizes: '100vw', focus: '50% 50%' },
]

function Collection({ item, layout, onAdd }) {
  return (
    <motion.article
      className={`coll ${layout.cls}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      data-cursor
    >
      <div className="coll__media" style={{ aspectRatio: layout.ratio }}>
        <Frame parallax={6}>
          <motion.div
            className="coll__hover"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <motion.div
              className="coll__hover"
              variants={{ rest: { x: '0%' }, hover: { x: '-1.5%' } }}
              transition={{ duration: 1.4, ease: EASE }}
            >
              <Img photo={item.photo} sizes={layout.sizes} focus={layout.focus} />
            </motion.div>
          </motion.div>
        </Frame>
        <span className="coll__no" aria-hidden="true">{item.no}</span>
      </div>

      <div className="coll__text">
        <Fade className="label">Collection {item.no}</Fade>
        <motion.h3 variants={{ rest: { x: 0 }, hover: { x: 14 } }} transition={{ duration: 0.8, ease: EASE }} className="display coll__title">
          {item.name} <em>Collection</em>
        </motion.h3>
        <Fade as="p" delay={0.1} className="body">{item.text}</Fade>

        <Fade delay={0.15} className="coll__piece">
          <div>
            <span className="coll__pname">{item.piece.name}</span>
            <span className="coll__pmeta">{item.piece.meta}</span>
          </div>
          <span className="coll__price">{item.piece.price}</span>
          <button className="coll__add" onClick={() => onAdd({ ...item.piece, image: `${IMG_BASE}${photos[item.photo].id}?auto=format&fit=crop&w=240&q=75` })} aria-label={`Add ${item.piece.name} to bag`}>
            <Plus size={15} strokeWidth={1.3} />
          </button>
        </Fade>

        <Fade delay={0.2}>
          <TextLink href="#collections" onClick={(e) => e.preventDefault()}>Explore the collection</TextLink>
        </Fade>
      </div>
    </motion.article>
  )
}

export default function Collections({ onAdd }) {
  return (
    <section className="collections" id="collections" aria-labelledby="collections-title">
      <header className="collections__head">
        <Fade className="label"><b>02</b> Signature Collections</Fade>
        <Lines
          id="collections-title"
          className="display"
          ready="view"
          lines={['Four ways to', <em key="e">hold a lifetime.</em>]}
        />
      </header>
      {collections.map((item, i) => (
        <Collection key={item.no} item={item} layout={layouts[i]} onAdd={onAdd} />
      ))}
    </section>
  )
}
