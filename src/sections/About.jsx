import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import '../styles/about.css';

const words = 'Most of my jobs start as a Figma file. I write the Liquid, PHP and JavaScript that turn it into a working store or site. And when a site is slow, hacked or suspended, I find out why and get it running again.'.split(' ');
function Word({ children, p, i }) {
  const opacity = useTransform(p, [i / words.length, (i + 3) / (words.length + 3)], [.16, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}
export default function About({ slot }) {
  const ref = useRef(null), calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] });
  return <section className="about" id="about"><div className="in">
    <div className="slot-b" ref={slot} />
    <div><h2 className="say" ref={ref}>{calm ? words.join(' ') : words.map((w, i) => <Word key={i} p={scrollYProgress} i={i}>{w}</Word>)}</h2>
      <p className="lede">I started as an intern in 2021 and now manage client builds. I hold a BS in Computer Science from Federal Urdu University, Karachi (2026).</p></div>
  </div></section>;
}
