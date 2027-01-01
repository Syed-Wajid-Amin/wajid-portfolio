import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cases } from '../data.js';
import '../styles/cases.css';

// Wide screens: the section pins and the cases slide sideways. Small screens: they simply stack.
export default function Cases() {
  const ref = useRef(null), rail = useRef(null), calm = useReducedMotion(), [far, setFar] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useEffect(() => {
    const wide = matchMedia('(min-width:1025px) and (min-height:600px)');
    const f = () => setFar(wide.matches && !calm ? Math.max(0, rail.current.scrollWidth - document.documentElement.clientWidth) : 0);
    const o = new ResizeObserver(f); o.observe(rail.current); addEventListener('resize', f); f();
    return () => { o.disconnect(); removeEventListener('resize', f); };
  }, [calm]);
  const x = useTransform(scrollYProgress, [.04, .96], [0, -far]);
  return <section className="cases" id="cases" ref={ref} style={far ? { height: `calc(100svh + ${far * 1.15}px)` } : undefined}><div className={far ? 'hold' : undefined}>
    <div className="in ch"><h2>Three problems I was handed</h2>{far > 0 && <div className="how" aria-hidden="true"><motion.i style={{ scaleX: scrollYProgress }} /></div>}</div>
    <motion.div className="rail" ref={rail} style={{ x }}>{cases.map(c => <article className="case" key={c.title}>
      <header><h3>{c.title}</h3><p>{c.where}</p></header>
      <dl><div><dt>Problem</dt><dd>{c.problem}</dd></div><div><dt>Solution</dt><dd>{c.solution}</dd></div><div className="won"><dt>Impact</dt><dd>{c.impact}</dd></div></dl>
    </article>)}</motion.div></div></section>;
}
