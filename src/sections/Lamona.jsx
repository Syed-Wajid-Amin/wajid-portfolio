import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import '../styles/lamona.css';

const parts = [
  ['Hero', 'Three banners that zoom on hover. Each one has its own link, image and text setting.', 150, 'photo'],
  ['Category tabs', 'The picture changes with the tab, so shoppers see a category before they open it.', 74, 'tabs'],
  ['Featured products', 'Real products from the store. The second photo shows on hover.', 84, 'grid'],
  ['Why shop with us', 'Four short reasons, each editable in the theme editor.', 50, 'four'],
  ['Promo slider', 'Arrows, dots, autoplay and swipe, without a slider app.', 78, 'dark'],
  ['Testimonials', 'Pick a face and the card swaps to that review.', 76, 'card'],
  ['Instagram gallery', 'A strip that scrolls sideways and snaps on phones.', 56, 'grid']
];
export default function Lamona() {
  const ref = useRef(null), [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setAt(Math.min(parts.length - 1, Math.max(0, Math.floor(v * parts.length)))));
  return <section className="lam" id="lamona" ref={ref}><div className="pin"><div className="in">
    <div className="tell">
      <h2>How the Lamona theme is put together</h2>
      <p>The home page is a stack of Liquid sections on Shopify's Horizon base. Custom work sits in separate files, so a Horizon update doesn't wipe it out.</p>
      <ol>{parts.map(([n, t], i) => <li key={n} data-on={i === at || undefined}><b>{n}</b><span>{t}</span></li>)}</ol>
    </div>
    <div className="scene" aria-hidden="true"><div className="sheet">
      {parts.map(([n, , h, k], i) => <motion.div key={n} className={`part ${k}`} style={{ height: h }}
        animate={{ z: i === at ? 90 : 0, opacity: i <= at ? 1 : .5 }} transition={{ type: 'spring', stiffness: 130, damping: 18 }}>
        {k === 'photo' ? null : Array.from({ length: { tabs: 3, grid: 5, four: 4, dark: 1, card: 1 }[k] }, (_, j) => <i key={j} />)}</motion.div>)}
    </div></div>
  </div></div></section>;
}
