import { useRef, useState } from 'react';
import { motion, useInView, useMotionValueEvent, useScroll } from 'motion/react';
import { H, W, X0, parts } from '../busters.js';
import '../styles/busters.css';

const u = n => `calc(${n} * var(--u))`;
const spring = { type: 'spring', stiffness: 70, damping: 17 };
// One real piece of the design: a dark socket on the page, and the piece itself that lifts out of it.
function Piece({ p, part, i, k, on, show }) {
  const radius = p.round || u(p.radius), box = { left: u(p.x - X0), top: u(p.y - part.top), width: u(p.w), height: u(p.h), borderRadius: radius, clipPath: p.clip };
  const art = { backgroundImage: show ? `url(img/bnp/${i}.webp)` : undefined, width: u(W), height: u(part.end - part.top), left: u(X0 - p.x), top: u(part.top - p.y), transformOrigin: `${u(p.x - X0 + p.w / 2)} ${u(p.y - part.top + p.h / 2)}`, transform: p.turn && `rotate(${-p.turn}deg)` };
  return <>
    <i className="socket" style={{ ...box, transform: p.turn && `rotate(${p.turn}deg)`, opacity: on ? .82 : 0 }} />
    <motion.div className="piece" data-flat={!!(p.clip || p.round) || undefined} style={{ ...box, rotate: p.turn || 0 }} initial={false} animate={{ z: on ? (innerWidth < 768 ? 38 : innerWidth < 1025 ? 55 : 75) * p.z : 0, opacity: on ? 1 : 0 }} transition={{ ...spring, delay: on ? .12 + k * .06 : 0, opacity: { duration: .3, delay: on ? 0 : .3 } }}><i style={art} /></motion.div>
  </>;
}
export default function Busters() {
  const ref = useRef(null), [at, setAt] = useState(0), show = useInView(ref, { once: true, margin: '900px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setAt(Math.min(parts.length - 1, Math.max(0, Math.floor(v * parts.length)))));
  const now = parts[at];
  return <section className="bnp" id="busters" ref={ref}><div className="pin">
    <div className="scene" aria-hidden="true"><div className="tilt"><motion.div className="sheet" initial={false} animate={{ y: `${-100 * (now.top + now.end) / 2 / H}%` }} transition={spring}>
      {parts.map((part, i) => <div key={part.name} className="slice" style={{ top: u(part.top), height: u(part.end - part.top) }}>
        <i className="art" style={{ backgroundImage: show ? `url(img/bnp/${i}.webp)` : undefined, opacity: i === at ? 1 : .42 }} />
        {part.up.map((p, k) => <Piece key={k} p={p} part={part} i={i} k={k} on={i === at} show={show} />)}
      </div>)}
    </motion.div></div></div>
    <div className="in"><div className="tell">
      <h2>How the Busters home page is put together</h2>
      <p>Tea, coffee, supplements, snacks and gifts share one store. The page gives each kind of shopper a place to start.</p>
      <ol>{parts.map((p, i) => <li key={p.name} data-on={i === at || undefined}><b>{p.name}</b><span>{p.text}</span></li>)}</ol>
    </div></div>
  </div></section>;
}
