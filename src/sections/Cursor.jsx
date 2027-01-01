import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import '../styles/cursor.css';

// A dot that trails the pointer and opens into a label over anything with data-cursor. Mouse only; the normal pointer stays.
export default function Cursor() {
  const [on] = useState(() => matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches);
  const [label, setLabel] = useState(''), [seen, setSeen] = useState(false);
  const mx = useMotionValue(0), my = useMotionValue(0), x = useSpring(mx, { stiffness: 420, damping: 34 }), y = useSpring(my, { stiffness: 420, damping: 34 });
  useEffect(() => {
    if (!on) return;
    const move = e => { mx.set(e.clientX); my.set(e.clientY); setSeen(true); setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor || ''); };
    const out = () => setSeen(false);
    addEventListener('pointermove', move, { passive: true }); document.documentElement.addEventListener('pointerleave', out);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out); };
  }, [on]);
  return on && <motion.div className="cur" style={{ x, y, opacity: seen ? 1 : 0 }} data-big={!!label || undefined} aria-hidden="true"><span>{label}</span></motion.div>;
}
