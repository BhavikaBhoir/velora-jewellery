import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Fade, Lines } from './Reveal'
import { EASE } from '../lib/motion'

const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | error | sending | done

  const submit = (e) => {
    e.preventDefault()
    if (!valid(email)) return setStatus('error')
    setStatus('sending')
    // Demo only: no backend. Swap in your provider (Netlify Forms, Mailchimp…) here.
    setTimeout(() => setStatus('done'), 900)
  }

  return (
    <section className="news" aria-labelledby="news-title">
      <div className="news__frame">
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
        <Fade className="label news__label"><b>07</b> Letters from VÉLORA</Fade>
        <Lines id="news-title" className="display news__title" ready="view" lines={['Let elegance', <em key="e">find you.</em>]} />
        <Fade as="p" delay={0.15} className="body news__text">Discover stories, collections and inspirations from the world of VÉLORA.</Fade>

        <Fade delay={0.25} className="news__formwrap">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.div key="ok" className="news__done" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
                <span><Check size={16} strokeWidth={1.4} /></span>
                <p>Thank you. Your first letter is on its way.</p>
              </motion.div>
            ) : (
              <motion.form key="form" className={`news__form ${status === 'error' ? 'has-error' : ''}`} onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
                  aria-invalid={status === 'error'}
                  aria-describedby="email-err"
                />
                <motion.button type="submit" aria-label="Subscribe to the newsletter" disabled={status === 'sending'} whileTap={{ scale: 0.97 }} whileHover="hover" initial="rest" animate="rest">
                  <span>{status === 'sending' ? 'Sending' : 'Subscribe'}</span>
                  <motion.span variants={{ rest: { x: 0 }, hover: { x: 5 } }} transition={{ duration: 0.4 }}><ArrowRight size={16} strokeWidth={1.3} /></motion.span>
                </motion.button>
                <i className="news__line" aria-hidden="true" />
                <p id="email-err" className="news__err" role="alert">{status === 'error' ? 'Please enter a valid email address.' : ''}</p>
              </motion.form>
            )}
          </AnimatePresence>
        </Fade>
        <Fade as="p" delay={0.3} className="caption news__fine">No noise. Only occasional letters. Unsubscribe whenever you wish.</Fade>
      </div>
    </section>
  )
}
