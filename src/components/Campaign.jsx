import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import Img from './Img'
import { Fade, Lines } from './Reveal'
import { TextLink } from './Button'

/** Full-bleed campaign moment: deep GSAP parallax + slow scale on a single photograph. */
export default function Campaign() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const small = window.matchMedia('(max-width: 768px)').matches
      const q = gsap.utils.selector(root.current)
      gsap.fromTo(
        q('.campaign__img'),
        { yPercent: small ? -6 : -12, scale: 1.18 },
        {
          yPercent: small ? 6 : 12,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
      gsap.fromTo(
        q('.campaign__content'),
        { yPercent: 8 },
        { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="campaign" ref={root} aria-labelledby="campaign-title">
      <div className="campaign__bg">
        <div className="campaign__img">
          <Img photo="stoneHoops" sizes="100vw" focus="72% 62%" alt="Twisted gold hoops resting on pale stones as light and shadow move across them" />
        </div>
      </div>
      <div className="campaign__shade" aria-hidden="true" />
      <div className="campaign__content">
        <Fade className="label"><b>04</b> The Campaign</Fade>
        <Lines
          id="campaign-title"
          className="display campaign__title"
          ready="view"
          lines={['Not made to', 'follow time.', <em key="a">Made to</em>, <em key="b">outlast it.</em>]}
        />
        <Fade delay={0.2}>
          <TextLink href="#collections" onClick={(e) => { e.preventDefault(); document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View the high jewellery
          </TextLink>
        </Fade>
      </div>
    </section>
  )
}
