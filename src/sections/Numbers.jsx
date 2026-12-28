import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { numbers } from '../data.js';
import '../styles/numbers.css';

function Count({ n, unit }) {
  const ref = useRef(null), seen = useInView(ref, { once: true, amount: .6 }), calm = useReducedMotion();
  const [v, setV] = useState(calm ? n : 0);
  useEffect(() => {
    if (!seen || calm) return;
    const c = animate(0, n, { duration: 1.6, ease: [.16, 1, .3, 1], onUpdate: x => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen]);
  return <dd ref={ref}><span aria-hidden="true">{v}{unit}</span><span className="sr">{n}{unit}</span></dd>;
}
export default function Numbers() {
  return <section className="numbers"><dl className="in">
    {numbers.map(x => <div key={x.label}><Count {...x} /><dt>{x.label}</dt></div>)}
  </dl></section>;
}
