import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import '../styles/statement.css';

const words = 'Most of my jobs start as a Figma file. I write the Liquid, PHP and JavaScript that turn it into a working store or site. And when a site is slow, hacked or suspended, I find out why and get it running again.'.split(' ');
function Word({ children, p, i }) {
  const opacity = useTransform(p, [i / words.length, (i + 3) / (words.length + 3)], [.16, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}
export default function Statement() {
  const ref = useRef(null), calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  return <section className="state"><p className="in" ref={ref}>{calm ? words.join(' ') : words.map((w, i) => <Word key={i} p={scrollYProgress} i={i}>{w}</Word>)}</p></section>;
}
