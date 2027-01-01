import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { services, tools } from '../data.js';
import '../styles/services.css';

const Thing = ({ s }) => s.show ? <strong>{s.show}</strong> : <img src={`img/${s.img}.webp`} width="460" height="287" alt="" loading="lazy" />;
export default function Services() {
  const [at, setAt] = useState(null), mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26 }), y = useSpring(my, { stiffness: 220, damping: 26 });
  const move = e => {
    if (e.pointerType !== 'mouse') return;
    if (at === null) { x.jump(e.clientX); y.jump(e.clientY); }
    mx.set(e.clientX); my.set(e.clientY);
  };
  return <section className="block" id="skills"><div className="in"><h2>What I can take off your hands</h2>
    <ul className="srv" onPointerMove={move} onPointerLeave={() => setAt(null)}>{services.map((s, i) => <li key={s.name} style={{ '--ground': s.skin[0], '--on': s.skin[1] }} onPointerEnter={e => { if (e.pointerType === 'mouse') { move(e); setAt(i); } }}>
      <h3>{s.name}</h3><p>{s.tags.join(', ')}</p><div className="still" aria-hidden="true"><Thing s={s} /></div></li>)}</ul></div>
    <motion.div className="follow" style={{ x, y }} aria-hidden="true"><AnimatePresence>{at !== null && <motion.div key={at} style={{ background: services[at].skin[0], color: services[at].skin[1] }}
      initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} exit={{ clipPath: 'inset(0 0 0 100%)' }} transition={{ duration: .4, ease: [.22, 1, .36, 1] }}><Thing s={services[at]} /></motion.div>}</AnimatePresence></motion.div>
    <div className="tape" aria-label={`Tools: ${tools.join(', ')}`} role="img"><div>{[0, 1].map(k => <span key={k}>{tools.map(t => <b key={t}>{t}</b>)}</span>)}</div></div>
  </section>;
}
