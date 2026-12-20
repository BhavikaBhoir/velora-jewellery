import { useCallback, useState } from 'react'
import { IMG_BASE, photos } from '../data/content'

const WIDTHS = [480, 800, 1200, 1800, 2400]
const url = (id, w) => `${IMG_BASE}${id}?auto=format&fit=max&w=${w}&q=80`

/**
 * Responsive, lazy, layout-safe photograph.
 * - srcset/sizes for responsive loading
 * - falls back to a second photo, then to the dark placeholder, if a URL fails
 * - fades in once decoded so there is never a hard pop
 */
export default function Img({ photo, sizes = '100vw', eager = false, className = '', style, alt, focus }) {
  const [key, setKey] = useState(photo)
  const [state, setState] = useState('loading') // loading | loaded | failed
  const data = photos[key]

  const ref = useCallback((node) => {
    // handles images that finished loading before React attached onLoad
    if (node && node.complete && node.naturalWidth > 0) setState('loaded')
  }, [])

  const onError = () => {
    const next = photos[key]?.fallback
    if (next && next !== key) {
      setKey(next)
      setState('loading')
    } else {
      setState('failed')
    }
  }

  if (!data || state === 'failed') {
    return <span className={`img-fallback ${className}`} style={style} role="img" aria-label={alt || photos[photo]?.alt} />
  }

  return (
    <img
      key={key}
      ref={ref}
      className={`img ${state === 'loaded' ? 'is-loaded' : ''} ${className}`}
      style={{ objectPosition: focus || data.focus, ...style }}
      src={url(data.id, 1200)}
      srcSet={WIDTHS.map((w) => `${url(data.id, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt ?? photos[photo].alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onLoad={() => setState('loaded')}
      onError={onError}
    />
  )
}
