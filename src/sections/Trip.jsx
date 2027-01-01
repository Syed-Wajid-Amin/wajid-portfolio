import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import About from './About.jsx';
import Hero from './Hero.jsx';

const img = <img src="img/wajid.webp" width="330" height="401" alt="Syed Wajid Amin" />;
const mix = (a, b, p) => a + (b - a) * p;
// Hero and About share one portrait. It travels from its place beside the name to its place in About as you scroll.
export default function Trip({ late, ...hero }) {
  const wrap = useRef(null), a = useRef(null), b = useRef(null), calm = useReducedMotion();
  const [box, setBox] = useState(null), p = useMotionValue(0), { scrollY } = useScroll();
  useEffect(() => {
    const at = e => { const w = wrap.current.getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - w.left, y: r.top - w.top, w: r.width, h: r.height }; };
    const read = () => { const A = at(a.current), B = at(b.current); setBox({ A, B, end: Math.max(200, B.y - innerHeight * .28) }); };
    const o = new ResizeObserver(read); [wrap, a, b].forEach(r => o.observe(r.current)); document.fonts?.ready.then(read);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!box) return;
    const f = v => { const t = Math.min(1, Math.max(0, v / box.end)); p.set(t * t * (3 - 2 * t)); };
    f(scrollY.get()); return scrollY.on('change', f);
  }, [box]);
  const { A = { x: 0, y: 0, w: 1, h: 1 }, B = A } = box || {};
  const x = useTransform(p, t => mix(A.x, B.x, t)), y = useTransform(p, t => mix(A.y, B.y, t));
  const scale = useTransform(p, t => mix(1, B.w / A.w, t)), rotate = useTransform(p, t => Math.sin(t * Math.PI) * -7);
  return <div className="trip" ref={wrap}>
    <Hero {...hero} late={late} slot={a} /><About slot={b} />
    {box && (calm ? <div className="flyer" style={{ width: B.w, height: B.h, transform: `translate(${B.x}px,${B.y}px)` }}>{img}</div>
      : <motion.div className="flyer" style={{ width: A.w, height: A.h, x, y, scale, rotate }}><motion.div style={{ height: '100%' }} initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: late + .35, duration: .9, ease: [.22, 1, .36, 1] }}>{img}</motion.div></motion.div>)}
  </div>;
}
