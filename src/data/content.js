/* ------------------------------------------------------------------
   VÉLORA — content & photography registry
   Every image used on the site is declared here, so swapping a photo
   means changing one line. Run `npm run check:images` to HEAD-check
   every URL from your own machine.

   `fallback` is the key of another photo to show if this one fails.
   `focus` is the CSS transform-origin / object-position used for
   macro crops — tune it if you swap a photograph.
------------------------------------------------------------------- */

export const IMG_BASE = 'https://images.unsplash.com/'

export const photos = {
  // — confirmed loading in the original project —
  ringNoir: {
    id: 'photo-1611652022419-a9419f74343d',
    alt: 'Halo diamond ring with a pavé band, photographed on black',
    focus: '48% 52%',
  },
  stoneHoops: {
    id: 'photo-1515562141207-7a88fb7ce338',
    alt: 'Twisted gold hoop earrings resting on pale stones in raking light',
    focus: '74% 70%',
  },
  pendant: {
    id: 'photo-1611591437281-460bfbe1220a',
    alt: 'Fine gold chains with a faceted blue pendant against warm light',
    focus: '50% 22%',
  },
  sapphireLeaf: {
    id: 'photo-1599643477877-530eb83abc8e',
    alt: 'Sapphire and diamond drop earrings resting on a green leaf',
    focus: '58% 58%',
  },
  necklaceNeck: {
    id: 'photo-1603561591411-07134e71a2a9',
    alt: 'Delicate diamond and gold necklaces on a collarbone',
    focus: '44% 62%',
  },

  // — additional editorial photography (swap freely) —
  maisonMain: {
    id: 'photo-1617038260897-41a1f14a8ca0',
    alt: 'Fine gold jewellery arranged in soft light',
    fallback: 'necklaceNeck',
  },
  maisonDetail: {
    id: 'photo-1535632787350-4e68ef0ac584',
    alt: 'Gold earrings in close detail',
    fallback: 'stoneHoops',
  },
  heritage: {
    id: 'photo-1605100804763-247f67b3557e',
    alt: 'A heritage gold necklace with a polished pendant',
    fallback: 'pendant',
  },
  journalLanguage: {
    id: 'photo-1617038220319-276d3cfab638',
    alt: 'A diamond ring in close, glittering detail',
    fallback: 'ringNoir',
  },
  journalTimeless: {
    id: 'photo-1599643478518-a784e5dc4c8f',
    alt: 'Sculptural gold jewellery on a quiet surface',
    fallback: 'stoneHoops',
  },
  journalCraft: {
    id: 'photo-1535632066927-ab7c9ab60908',
    alt: 'Jewellery pieces laid out on a craftsman’s bench',
    fallback: 'sapphireLeaf',
  },
}

export const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'Maison', href: '#maison' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Journal', href: '#journal' },
]

export const collections = [
  {
    no: '01',
    name: 'The Rosé Lumière',
    photo: 'sapphireLeaf',
    text: 'Softly luminous stones set in warm precious metals, designed to catch the light with every movement.',
    piece: { name: 'Rosé Halo Hoops', meta: '18K recycled gold · Sapphire', price: '$640' },
  },
  {
    no: '02',
    name: 'The Pearl Edit',
    photo: 'necklaceNeck',
    text: 'Delicate pearls and fine chains bring an understated glow to everyday dressing.',
    piece: { name: 'Pearl Line Necklace', meta: '18K gold · Natural diamond', price: '$780' },
  },
  {
    no: '03',
    name: 'The Blush Atelier',
    photo: 'pendant',
    text: 'Blush-toned gemstones and sculptural gold capture the warmth of a fleeting sunset.',
    piece: { name: 'Blush Solstice Pendant', meta: '18K gold · White sapphire', price: '$890' },
  },
  {
    no: '04',
    name: 'The Heirloom Edit',
    photo: 'heritage',
    text: 'Contemporary keepsakes with graceful silhouettes, created to become tomorrow’s heirlooms.',
    piece: { name: 'Heirloom Drop Pendant', meta: '18K gold · Hand-polished', price: '$1,650' },
  },
]

export const craftStages = [
  {
    no: 'I',
    title: 'The Diamond',
    text: 'Every stone is graded under north light and set by hand, so it catches the room, not the label.',
    photo: 'ringNoir',
    scale: 2.1,
  },
  {
    no: 'II',
    title: 'The Gold',
    text: 'Recycled 18K gold, twisted, forged and polished until it holds a warmth you can feel.',
    photo: 'stoneHoops',
    scale: 2.4,
  },
  {
    no: 'III',
    title: 'The Gemstone',
    text: 'Sapphires chosen for depth rather than size, cut to keep their colour alive in any light.',
    photo: 'sapphireLeaf',
    scale: 2.2,
  },
  {
    no: 'IV',
    title: 'The Finish',
    text: 'Link by link, a final hand-finish. The last detail is always the one you will not see — only feel.',
    photo: 'necklaceNeck',
    scale: 2.3,
  },
]

export const promises = [
  {
    no: 'I',
    title: 'Exceptional Craftsmanship',
    text: 'Each piece passes through the hands of a single atelier, from first sketch to final polish.',
  },
  {
    no: 'II',
    title: 'Timeless Design',
    text: 'We design for decades, not seasons. Restraint is our signature, proportion is our discipline.',
  },
  {
    no: 'III',
    title: 'Meaningful Luxury',
    text: 'Responsibly sourced gold and stones, and a lifetime of care for every piece we make.',
  },
]

export const journal = [
  {
    cat: 'Insight',
    read: '6 min read',
    title: 'The Language of Fine Jewellery',
    text: 'Cut, colour, clarity and the quiet vocabulary behind every great piece.',
    photo: 'journalLanguage',
  },
  {
    cat: 'Philosophy',
    read: '4 min read',
    title: 'The Beauty of Timeless Design',
    text: 'Why the pieces we keep are always the ones that never tried to be fashionable.',
    photo: 'journalTimeless',
  },
  {
    cat: 'Atelier',
    read: '8 min read',
    title: 'A Closer Look at Craftsmanship',
    text: 'Inside the atelier, where a single ring takes weeks to become itself.',
    photo: 'journalCraft',
  },
]

export const footerCollections = ['The Rosé Lumière', 'The Pearl Edit', 'The Blush Atelier', 'The Heirloom Edit']
