import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { ScrollTrigger } from './lib/gsap'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Maison from './components/Maison'
import Collections from './components/Collections'
import Craft from './components/Craft'
import Campaign from './components/Campaign'
import PromiseSection from './components/Promise'
import Journal from './components/Journal'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [bagItems, setBagItems] = useState([])
  const bag = bagItems.reduce((sum, item) => sum + item.qty, 0)
  const addToBag = useCallback((piece) => setBagItems(current => {
    const existing = current.find(item => item.id === piece.name)
    return existing ? current.map(item => item.id === piece.name ? { ...item, qty: item.qty + 1 } : item) : [...current, { id: piece.name, ...piece, qty: 1 }]
  }), [])
  const removeFromBag = useCallback((id) => setBagItems(current => current.filter(item => item.id !== id)), [])
  const changeBagQty = useCallback((id, delta) => setBagItems(current => current.map(item => item.id === id ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0)), [])
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  const done = useCallback(() => setLoading(false), [])

  // Hero choreography starts the moment the preloader begins lifting.
  const onPreloaderLift = useCallback(() => setReady(true), [])

  useEffect(() => {
    if (!loading) {
      document.documentElement.classList.remove('is-loading')
      window.scrollTo(0, 0)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }, [loading])

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#maison">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Cursor />
      <Nav ready={ready} bag={bag} items={bagItems} onRemoveItem={removeFromBag} onChangeQty={changeBagQty} />
      <main>
        <Hero ready={ready} />
        <Maison />
        <Collections onAdd={addToBag} />
        <Craft />
        <Campaign />
        <PromiseSection />
        <Journal />
        <Newsletter />
      </main>
      <Footer />
      {loading && <Preloader onLift={onPreloaderLift} onDone={done} />}
    </MotionConfig>
  )
}
