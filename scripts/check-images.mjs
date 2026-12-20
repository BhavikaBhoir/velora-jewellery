// Usage: npm run check:images
// HEAD-checks every photograph in src/data/content.js from your own machine.
import { photos, IMG_BASE } from '../src/data/content.js'

let bad = 0
for (const [key, p] of Object.entries(photos)) {
  const url = `${IMG_BASE}${p.id}?auto=format&fit=max&w=400&q=60`
  try {
    const res = await fetch(url, { method: 'HEAD' })
    const ok = res.ok && (res.headers.get('content-type') || '').startsWith('image/')
    if (!ok) bad += 1
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${key.padEnd(18)} ${res.status} ${url}`)
  } catch (e) {
    bad += 1
    console.log(`FAIL ${key.padEnd(18)} ${e.message}`)
  }
}
console.log(bad ? `\n${bad} image(s) failed — replace the id in src/data/content.js` : '\nAll images reachable.')
process.exit(bad ? 1 : 0)
