import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { email, linkedin } from '../data.js';
import '../styles/menu.css';

const links = [['About', 'about'], ['What I do', 'skills'], ['Live sites', 'work'], ['Case studies', 'cases'], ['Experience', 'experience'], ['Contact', 'contact']];
export default function Menu({ open, setOpen }) {
  const btn = useRef(null), box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement, esc = e => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    root.style.overflow = 'hidden'; addEventListener('keydown', esc);
    box.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => { root.style.overflow = ''; removeEventListener('keydown', esc); };
  }, [open]);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const flip = () => { const d = !dark; setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light'; try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch { /* private mode */ } };
  return <>
    <button className="tbtn" type="button" aria-label={dark ? 'Use the light theme' : 'Use the dark theme'} onClick={flip}><i data-dark={dark || undefined} /></button>
    <button ref={btn} className="mbtn" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
    <AnimatePresence>{open && <motion.div id="menu" className="menu" ref={box}
      initial={{ clipPath: 'circle(0% at calc(100% - 58px) 58px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 58px) 58px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 58px) 58px)' }}
      transition={{ duration: .7, ease: [.6, 0, .15, 1] }}>
      <nav className="in" aria-label="Main"><ul>{links.map(([n, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{n}</a></li>)}</ul>
        <div className="mfoot"><a href={`mailto:${email}`}>{email}</a><a href={linkedin} target="_blank" rel="noopener">LinkedIn</a><a href="Syed_Wajid_Amin_Resume.pdf" download>Download resume</a></div></nav>
    </motion.div>}</AnimatePresence>
  </>;
}
