import Img from './Img'
import { Fade, Frame, Lines, Rule } from './Reveal'
import { TextLink } from './Button'
import { goTo } from './Nav'

const facts = [
  ['18K', 'Recycled gold'],
  ['Hand', 'Finished in atelier'],
  ['Life', 'Care & restoration'],
]

export default function Maison() {
  return (
    <section className="maison" id="maison" aria-labelledby="maison-title">
      <div className="maison__grid">
        <div className="maison__head">
          <Fade className="label"><b>01</b> The Maison</Fade>
          <Lines
            id="maison-title"
            className="display maison__title"
            ready="view"
            lines={['Beauty is temporary.', <em key="e">Elegance is eternal.</em>]}
          />
        </div>

        <Frame className="maison__main" parallax={8}>
          <Img photo="maisonMain" sizes="(min-width: 900px) 42vw, 90vw" />
        </Frame>

        <div className="maison__copy">
          <Rule />
          <Fade delay={0.1} as="p" className="lead">
            VÉLORA was born from a quiet conviction: that true luxury is not loud. It is the weight of a clasp, the warmth of gold against skin,
            the stone you notice only when someone leans close.
          </Fade>
          <Fade delay={0.2} as="p" className="body">
            Each piece is drawn, cast and finished in a single atelier, shaped slowly by people who believe that time spent is the only
            ingredient that cannot be imitated.
          </Fade>
          <Fade delay={0.3}>
            <TextLink href="#craftsmanship" onClick={(e) => goTo(e, '#craftsmanship')}>Discover our craft</TextLink>
          </Fade>
        </div>

        <Frame className="maison__detail" parallax={10} delay={0.2} from="right">
          <Img photo="maisonDetail" sizes="(min-width: 900px) 22vw, 50vw" />
        </Frame>
        <Fade className="caption maison__caption" as="p">Fig. 01 — Gold, in its most honest form</Fade>

        <ul className="maison__facts">
          {facts.map(([a, b], i) => (
            <Fade as="li" key={a} delay={i * 0.12}>
              <strong>{a}</strong>
              <span>{b}</span>
            </Fade>
          ))}
        </ul>
      </div>
    </section>
  )
}
