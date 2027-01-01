import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { more, sites } from '../data.js';
import Icon from './Icon.jsx';
import '../styles/work.css';

function Panel({ s, i, last }) {
  const ref = useRef(null), calm = useReducedMotion();
  const into = useScroll({ target: ref, offset: ['start end', 'start start'] }).scrollYProgress;
  const out = useScroll({ target: ref, offset: ['end end', 'end start'] }).scrollYProgress;
  const y = useTransform(into, [0, 1], [calm ? 0 : 160, 0]), rotate = useTransform(into, [0, 1], [calm ? 0 : 5, 0]);
  const scale = useTransform(out, [0, 1], [1, calm || last ? 1 : .94]);
  const [ground, on, btn, btnOn] = s.skin;
  return <li ref={ref} className="slot" style={{ '--i': i }}><motion.article className="panel" style={{ scale, '--ground': ground, '--on': on, '--btn': btn, '--btn-on': btnOn }}>
    <div className="in">
      <div className="copy"><h3>{s.name}</h3><p>{s.text}</p><small>{s.kind}</small>
        <a className="btn" href={`https://${s.url}/`} target="_blank" rel="noopener">{s.url.replace('www.', '')}<Icon n="out" /></a></div>
      <motion.img data-cursor={s.name} style={{ y, rotate }} src={`img/${s.id}.webp`} width="1378" height="861" alt={`${s.name} home page`} loading="lazy" />
    </div></motion.article></li>;
}
export default function Work() {
  return <section id="work" className="work">
    <div className="in head"><h2>Six sites, open and live</h2><p className="lede">Most of the Shopify stores were built at Pulsead, for clients of its agency brand Code Orbitals.</p></div>
    <ol className="panels">{sites.map((s, i) => <Panel key={s.id} s={s} i={i} last={i === sites.length - 1} />)}</ol>
    <div className="in"><h3 className="also-h">Three more to look through</h3><ul className="also">{more.map(([n, t, u]) =>
      <li key={u}><b>{n}</b><span>{t}</span><a href={`https://${u}/`} target="_blank" rel="noopener">{u}</a></li>)}</ul></div>
  </section>;
}
