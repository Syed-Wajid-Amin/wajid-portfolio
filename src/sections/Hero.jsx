import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { sites } from '../data.js';
import '../styles/hero.css';

const ease = [0.22, 1, 0.36, 1];
const Line = ({ children, d }) => <span className="mask"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, delay: d, ease }}>{children}</motion.span></span>;

export default function Hero({ site, setSite, ask }) {
  const calm = useReducedMotion(), root = useRef(null);
  const [wipe, setWipe] = useState(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] });
  const lift = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -90]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-.5, .5], [4, -4]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-.5, .5], [-5, 5]), { stiffness: 120, damping: 18 });
  const tilt = e => {
    if (calm || e.pointerType !== 'mouse') return;
    const b = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - b.left) / b.width - .5); my.set((e.clientY - b.top) / b.height - .5);
  };
  const pick = (s, e) => {
    if (s.id === site.id) return;
    const b = root.current.getBoundingClientRect(), t = e.currentTarget.getBoundingClientRect();
    setWipe({ id: s.id, from: site.skin[0], to: s.skin[0], x: t.left + 30 - b.left, y: t.top + t.height / 2 - b.top });
    setSite(s);
  };
  return <section className="hero" id="top" ref={root} style={{ background: wipe && !calm ? wipe.from : undefined }}>
    {wipe && !calm && <motion.div key={wipe.id} className="wipe" style={{ background: wipe.to }}
      initial={{ clipPath: `circle(0px at ${wipe.x}px ${wipe.y}px)` }} animate={{ clipPath: `circle(2600px at ${wipe.x}px ${wipe.y}px)` }}
      transition={{ duration: 1, ease: [.5, 0, .2, 1] }} onAnimationComplete={() => setWipe(null)} />}
    <header className="in top"><a className="name" href="#top">Syed Wajid Amin</a>
      <nav aria-label="Main"><a href="#work">Work</a><a className="opt" href="#skills">Skills</a><a className="opt" href="#experience">Experience</a><a href="#contact">Contact</a></nav></header>
    <div className="in body">
      <div className="say">
        <h1><Line d={.05}>I build Shopify stores</Line><Line d={.15}>and WordPress sites.</Line></h1>
        <motion.div className="side" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55, duration: .6 }}>
          <p>I'm Wajid, a Senior CMS Developer in Karachi. Pick a live site I worked on and this page puts on its colors.</p>
          <button className="btn" type="button" onClick={() => ask()}>Ask my AI anything</button>
        </motion.div>
      </div>
      <motion.div className="persp" style={{ y: lift }} onPointerMove={tilt} onPointerLeave={() => { mx.set(0); my.set(0); }}>
        <motion.div initial={{ y: 140, rotateX: 28, opacity: 0 }} animate={{ y: 0, rotateX: 0, opacity: 1 }} transition={{ duration: 1.1, delay: .25, ease }} style={{ transformPerspective: 1400 }}>
          <motion.div className="stage" style={{ rotateX: rx, rotateY: ry }}>
            <div className="view">
              <div className="bar"><i aria-hidden="true" /><span>{site.url.replace('www.', '')}</span><a href={`https://${site.url}/`} target="_blank" rel="noopener">Open site</a></div>
              <div className="shot"><AnimatePresence initial={false}>
                <motion.img key={site.id} src={`img/${site.id}.webp`} width="1378" height="861" alt={`${site.name} home page`}
                  initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-30%', opacity: .4 }} transition={{ duration: .85, ease }} />
              </AnimatePresence></div>
            </div>
            <div className="pick" role="group" aria-label="Pick a site">
              {sites.map(s => <button key={s.id} type="button" aria-pressed={s.id === site.id} style={{ '--sw': s.skin[0] }} onClick={e => pick(s, e)}>
                {s.id === site.id && <motion.em layoutId="picked" transition={{ duration: .5, ease }} />}<b>{s.name}</b><small>{s.kind}</small></button>)}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  </section>;
}
