import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { sites } from '../data.js';
import Folds from './Folds.jsx';
import Icon from './Icon.jsx';
import '../styles/hero.css';

const ease = [0.22, 1, 0.36, 1];
const Line = ({ children, d }) => <span className="mask" aria-hidden="true">{[...children].map((c, i) => <motion.span key={i} initial={{ y: '115%' }} animate={{ y: 0 }} transition={{ duration: .9, delay: d + i * .035, ease }}>{c === ' ' ? '\u00a0' : c}</motion.span>)}</span>;

export default function Hero({ site, setSite, ask, slot, late }) {
  const calm = useReducedMotion(), root = useRef(null), from = useRef([0, 0]);
  const pick = (s, e) => {
    if (s.id === site.id) return;
    const b = root.current.getBoundingClientRect(), t = e.currentTarget.getBoundingClientRect();
    from.current = [t.left + t.width / 2 - b.left, t.top + t.height / 2 - b.top];
    setSite(s);
  };
  return <section className="hero" id="top" ref={root}>
    <Folds skin={site.skin} from={from.current} calm={calm} />
    <div className="in body">
      <div className="wrap"><div className="name">
        <div className="top3"><p className="role">Senior CMS Developer, Karachi</p><h1 aria-label="Syed Wajid Amin"><Line d={late}>Syed Wajid</Line><Line d={late + .2}>Amin</Line></h1></div>
        <div className="slot-a" ref={slot} />
        <motion.div className="side" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: late + .7, duration: .6 }}>
          <p>I build Shopify stores and WordPress sites. Pick a live one and this page puts on its colors.</p>
          <div className="acts"><a className="btn" href="#work">See my work<Icon n="down" /></a><button className="btn line" type="button" onClick={() => ask()}>Ask my AI<Icon n="chat" /></button></div>
        </motion.div>
      </div></div>
      <div className="pick" role="group" aria-label="Pick a site">
        {sites.map((s, i) => <motion.button key={s.id} type="button" aria-pressed={s.id === site.id} onClick={e => pick(s, e)} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: late + .45 + i * .06, duration: .7, ease }}>
          <span><img src={`img/${s.id}-s.webp`} width="460" height="287" alt="" /></span><b>{s.name}</b></motion.button>)}
      </div>
    </div>
  </section>;
}
