import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import Img from './Img'
import { Fade, Lines } from './Reveal'
import { craftStages, photos } from '../data/content'

/**
 * Pinned macro-photography documentary.
 * One GSAP timeline, scrubbed by scroll, choreographs four stages:
 * clip-path wipes between photographs, a macro zoom pulling back on each,
 * crossfading captions and a gold progress line.
 * Reduced-motion users get the same content as a plain stacked list.
 */
export default function Craft() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root.current)
      const layers = q('.craft__layer')
      const imgs = q('.craft__layer .craft__zoom')
      const caps = q('.craft__cap')
      const nums = q('.craft__num')
      const n = layers.length
      const small = window.matchMedia('(max-width: 768px)').matches

      gsap.set(layers.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' })
      gsap.set(caps.slice(1), { autoAlpha: 0, y: 36 })
      gsap.set(nums.slice(1), { autoAlpha: 0, yPercent: 60 })
      imgs.forEach((el, i) => gsap.set(el, { scale: craftScale(el) * 1.0 }))

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: q('.craft__pin')[0],
          start: 'top top',
          end: () => `+=${window.innerHeight * (small ? 2.6 : 3.4)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(q('.craft__bar span'), { scaleY: 1, duration: n }, 0)
      // stage 0: macro pulls back slowly while it is on screen
      tl.to(imgs[0], { scale: 1.12, duration: 1 }, 0)

      for (let i = 1; i < n; i += 1) {
        const t = i - 0.18
        tl.to(layers[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, t)
        tl.to(layers[i - 1], { yPercent: -6, duration: 0.5, ease: 'power2.inOut' }, t)
        tl.to(imgs[i - 1], { opacity: 0.35, duration: 0.5 }, t)
        tl.to(caps[i - 1], { autoAlpha: 0, y: -30, duration: 0.3, ease: 'power2.in' }, t)
        tl.to(nums[i - 1], { autoAlpha: 0, yPercent: -60, duration: 0.3, ease: 'power2.in' }, t)
        tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, t + 0.25)
        tl.to(nums[i], { autoAlpha: 1, yPercent: 0, duration: 0.4, ease: 'power2.out' }, t + 0.25)
        tl.fromTo(imgs[i], { scale: craftScale(imgs[i]) }, { scale: 1.12, duration: 1 }, t)
      }
      tl.to({}, { duration: 0.15 }) // brief hold on the final stage
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="craft" id="craftsmanship" aria-labelledby="craft-title" ref={root}>
      <div className="craft__pin">
        <div className="craft__stage">
          <div className="craft__text">
            <Fade className="label"><b>03</b> The Art of Craftsmanship</Fade>
            <Lines
              id="craft-title"
              className="display craft__title"
              ready="view"
              lines={['Where artistry', <em key="e">meets perfection.</em>]}
            />
            <div className="craft__caps">
              {craftStages.map((s) => (
                <div className="craft__cap" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="craft__visual">
            <div className="craft__frame">
              {craftStages.map((s, i) => (
                <div className="craft__layer" key={s.title}>
                  <div className="craft__zoom" data-scale={s.scale} style={{ transformOrigin: photos[s.photo].focus }}>
                    <Img photo={s.photo} sizes="(min-width: 900px) 48vw, 100vw" eager={i === 0} alt={`${s.title} — macro detail`} />
                  </div>
                </div>
              ))}
              <div className="craft__vignette" aria-hidden="true" />
            </div>
            <div className="craft__meta" aria-hidden="true">
              <div className="craft__numwrap">
                {craftStages.map((s) => <span className="craft__num" key={s.no}>{s.no}</span>)}
              </div>
              <span className="craft__of">/ IV</span>
            </div>
            <div className="craft__bar" aria-hidden="true"><span /></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function craftScale(el) {
  return parseFloat(el.dataset.scale || '1.8')
}
