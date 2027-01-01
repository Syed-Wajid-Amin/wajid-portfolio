import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { reels, sites } from '../data.js';
import Icon from './Icon.jsx';
import '../styles/reels.css';

// Infinite loop: the list is drawn twice and slides by exactly half its width. Only clips on screen load and play.
const list = reels.map(id => sites.find(s => s.id === id));
const Card = ({ s, copy }) => <li aria-hidden={copy || undefined}><a data-cursor="Open" href={`https://${s.url}/`} target="_blank" rel="noopener" tabIndex={copy ? -1 : undefined}>
    <video src={`video/${s.id}.mp4`} poster={`video/${s.id}.jpg`} width="720" height="900" muted loop playsInline preload="none" aria-label={`${s.name} home page in 3D`} />
    <b>{s.name}</b><small>{s.kind}</small></a></li>;
const wall = ['bnp/2', 'playground', 'bnp/3', 'solace', 'bnp/4', 'norabel', 'bnp/5', 'valiant', 'bnp/6', 'bakery'];
function Wall() {
  const ref = useRef(null), calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], calm ? ['-10%', '-10%'] : ['-34%', '0%']), { stiffness: 90, damping: 24 });
  return <div className="wall" ref={ref} aria-hidden="true"><motion.div style={{ x }}>{wall.map(n => <img key={n} src={`img/${n}.webp`} width="400" height="250" alt="" loading="lazy" />)}</motion.div></div>;
}
export default function Reels() {
  const calm = useReducedMotion(), [stop, setStop] = useState(!!calm), track = useRef(null);
  useEffect(() => {
    const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting && !stop) v.play().catch(() => {}); else v.pause(); }), { rootMargin: '0px 60px' });
    track.current.querySelectorAll('video').forEach(v => seen.observe(v));
    return () => seen.disconnect();
  }, [stop]);
  return <section className="block reels" id="reels">
    <div className="in rl"><h2>The stores, in motion</h2><button className="btn solid" type="button" onClick={() => setStop(!stop)}>{stop ? 'Play videos' : 'Pause videos'}<Icon n={stop ? 'play' : 'pause'} /></button></div>
    <div className="belt"><ul ref={track} style={{ animationPlayState: stop ? 'paused' : undefined }}>
      {list.map(s => <Card key={s.id} s={s} />)}{list.map(s => <Card key={'c' + s.id} s={s} copy />)}</ul></div>
    <Wall />
  </section>;
}
