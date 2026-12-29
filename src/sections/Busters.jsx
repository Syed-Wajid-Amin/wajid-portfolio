import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import '../styles/busters.css';

const parts = [
  ['Hero', 'The product stands between the two halves of the headline, with a button on each choice: shop all, or find a flavor.', 150, 'photo', 0],
  ['Category cards', 'Five tilted cards, each with a short line on what is inside.', 96, 'tilt', 5],
  ['Shop by state of mind', 'Wake up, lock in, wind down or give better. It helps shoppers who don\u2019t know a product name yet.', 84, 'four', 4],
  ['Best sellers', 'A product slider. Discounted cards show a sale badge, the old price and the new one.', 84, 'grid', 5],
  ['Tea banner', 'One promo with its own picture, text and link.', 64, 'promo', 1],
  ['Collections', 'Six collections from teas to apparel, and a link to everything.', 72, 'grid', 6]
];
export default function Busters() {
  const ref = useRef(null), [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setAt(Math.min(parts.length - 1, Math.max(0, Math.floor(v * parts.length)))));
  return <section className="bnp" id="busters" ref={ref}><div className="pin"><div className="in">
    <div className="tell">
      <h2>How the Busters home page is put together</h2>
      <p>Tea, coffee, supplements, snacks and gifts share one store. The page gives each kind of shopper a place to start.</p>
      <ol>{parts.map(([n, t], i) => <li key={n} data-on={i === at || undefined}><b>{n}</b><span>{t}</span></li>)}</ol>
    </div>
    <div className="scene" aria-hidden="true"><div className="sheet">
      {parts.map(([n, , h, k, c], i) => <motion.div key={n} className={`part ${k}`} data-on={i === at || undefined} style={{ height: h }}
        animate={{ z: i === at ? 90 : 0, opacity: i <= at ? 1 : .5 }} transition={{ type: 'spring', stiffness: 130, damping: 18 }}>
        {Array.from({ length: c }, (_, j) => <i key={j} />)}</motion.div>)}
    </div></div>
  </div></div></section>;
}
