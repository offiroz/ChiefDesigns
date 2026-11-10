/* בודק כל צמד צבע/רקע שבאמת בשימוש בקוד מול WCAG AA */
const L = (h) => {
  h = h.replace('#','')
  const c = [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255)
       .map(x => x <= 0.03928 ? x/12.92 : ((x+0.055)/1.055)**2.4)
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2]
}
const CR = (a,b) => { const [x,y] = [L(a),L(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05) }

/* צבעי מערכת העיצוב של Chief Studios (tokens.json), בהיר וכהה */
const WHITE='#FFFFFF', NAVY='#273E47'
const PAGE='#F1F5F6', CARD='#FFFFFF', INV='#273E47'
const PAGE_D='#152228', CARD_D='#1E323A', INV_D='#101C21'

const pairs = [
  // מצב בהיר
  ['ink on page',            '#273E47', PAGE,   4.5],
  ['ink on card',            '#273E47', CARD,   4.5],
  ['ink-muted on card',      '#5E7480', CARD,   4.5],
  ['accent-text on page',    '#A82A4C', PAGE,   4.5],
  ['accent-text on card',    '#A82A4C', CARD,   4.5],
  ['teal-text on card',      '#00706A', CARD,   4.5],
  ['teal-text on page',      '#00706A', PAGE,   4.5],
  ['btn primary',            WHITE,     '#A82A4C', 4.5],
  ['btn primary hover',      WHITE,     '#8F2241', 4.5],
  ['btn turquoise',          NAVY,      '#00D9C0', 4.5],
  ['on-inverse',             WHITE,     INV,    4.5],
  ['on-inverse muted',       '#93AEB8', INV,    4.5],
  ['on-inverse accent',      '#FF9EB5', INV,    4.5],
  ['on-inverse teal',        '#00D9C0', INV,    4.5],
  ['focus ring',             '#A82A4C', PAGE,   3.0],
  // מצב כהה
  ['ink on page (dark)',     '#F2F7F8', PAGE_D, 4.5],
  ['ink on card (dark)',     '#F2F7F8', CARD_D, 4.5],
  ['ink-muted card (dark)',  '#93AEB8', CARD_D, 4.5],
  ['accent page (dark)',     '#FF9EB5', PAGE_D, 4.5],
  ['accent card (dark)',     '#FF9EB5', CARD_D, 4.5],
  ['teal card (dark)',       '#00D9C0', CARD_D, 4.5],
  ['btn primary (dark)',     PAGE_D,    '#FF9EB5', 4.5],
  ['btn primary hov (dark)', PAGE_D,    '#FFB8C9', 4.5],
  ['on-inverse (dark)',      WHITE,     INV_D,  4.5],
  ['inverse muted (dark)',   '#93AEB8', INV_D,  4.5],
  ['inverse accent (dark)',  '#FF9EB5', INV_D,  4.5],
]

let fail = 0
for (const [name, fg, bg, min] of pairs) {
  const r = CR(fg, bg)
  const ok = r >= min
  if (!ok) fail++
  console.log(`${ok ? '✓' : '✗'}  ${name.padEnd(22)} ${fg} on ${bg}  ${r.toFixed(2)}:1  (min ${min})`)
}
console.log(fail === 0 ? '\nכל הצמדים עוברים WCAG AA' : `\n${fail} כשלונות`)
process.exit(fail ? 1 : 0)
