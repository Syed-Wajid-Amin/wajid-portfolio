import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValueEvent, useScroll } from 'motion/react';
import '../styles/busters.css';

// Real sections of bustersnewplace.com: name, note, image height at 1000px wide (public/img/bnp/1.webp and on).
const parts = [
  ['Hero', 'The product stands between the two halves of the headline, with a button on each choice: shop all, or find a flavor.', 664],
  ['Category cards', 'Five tilted cards, each with a short line on what is inside.', 1149],
  ['Shop by state of mind', 'Wake up, lock in, wind down or give better. It helps shoppers who don\u2019t know a product name yet.', 623],
  ['Best sellers', 'A product slider. Discounted cards show a sale badge, the old price and the new one.', 590],
  ['Tea banner', 'One promo with its own picture, text and link.', 453],
  ['Collections', 'Six collections from teas to apparel, and a link to everything.', 545],
  ['Socials and footer', 'Instagram, page links, newsletter sign-up, payment icons and the logo at full size.', 608]
];
const spring = { type: 'spring', stiffness: 90, damping: 18 };
export default function Busters() {
  const ref = useRef(null), sheet = useRef(null), [at, setAt] = useState(0), [y, setY] = useState(0);
  const show = useInView(ref, { once: true, margin: '900px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setAt(Math.min(parts.length - 1, Math.max(0, Math.floor(v * parts.length)))));
  // Slide the sheet along its own length so the current section sits in the middle.
  useEffect(() => {
    const f = () => { const p = sheet.current.children[at]; setY(-(p.offsetTop + p.offsetHeight / 2)); };
    f(); const o = new ResizeObserver(f); o.observe(sheet.current); return () => o.disconnect();
  }, [at]);
  return <section className="bnp" id="busters" ref={ref}><div className="pin">
    <div className="scene" aria-hidden="true"><div className="tilt"><motion.div className="sheet" ref={sheet} initial={false} animate={{ y }} transition={spring}>
      {parts.map(([n, , h], i) => <motion.div key={n} className="part" data-on={i === at || undefined} style={{ aspectRatio: `1000/${h}` }} initial={false}
        animate={{ z: i === at ? 90 : 0, scale: i === at ? 1.12 : 1 }} transition={spring}>
        {show && <img src={`img/bnp/${i + 1}.webp`} width="1000" height={h} alt="" />}</motion.div>)}
    </motion.div></div></div>
    <div className="in"><div className="tell">
      <h2>How the Busters home page is put together</h2>
      <p>Tea, coffee, supplements, snacks and gifts share one store. The page gives each kind of shopper a place to start.</p>
      <ol>{parts.map(([n, t], i) => <li key={n} data-on={i === at || undefined}><b>{n}</b><span>{t}</span></li>)}</ol>
    </div></div>
  </div></section>;
}
