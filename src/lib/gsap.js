import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Registered once, imported everywhere GSAP is needed.
gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }
