import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { email, linkedin, phone, whatsapp } from '../data.js';
import Icon from './Icon.jsx';
import '../styles/menu.css';

const links = [['About', 'about', 'user'], ['What I do', 'skills', 'code'], ['Live sites', 'work', 'window'], ['Case studies', 'cases', 'file'], ['Experience', 'experience', 'clock'], ['Contact', 'contact']];
export default function Menu({ open, setOpen }) {
  const [here, setHere] = useState(''), [top, setTop] = useState(true);
  useEffect(() => {
    const els = links.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const f = () => { setTop(scrollY < 12); let h = ''; for (const e of els) if (e.getBoundingClientRect().top < innerHeight * .45) h = e.id; setHere(scrollY + innerHeight > document.documentElement.scrollHeight - 80 ? 'contact' : h); };
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f);
  }, []);
  const btn = useRef(null), box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement, esc = e => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    root.style.overflow = 'hidden'; window.lenis?.stop(); addEventListener('keydown', esc);
    box.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => { root.style.overflow = ''; window.lenis?.start(); removeEventListener('keydown', esc); };
  }, [open]);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const flip = () => { const d = !dark; setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light'; try { localStorage.setItem('theme', d ? 'dark' : 'light'); } catch { /* private mode */ } };
  return <>
    <header className="bar" data-open={open || undefined} data-top={top || undefined}><div>
    <a className="brand" href="#top" onClick={() => setOpen(false)}>Syed Wajid Amin</a>
    <nav className="strip" aria-label="Sections" inert={open}>
      {links.slice(0, -1).map(([n, id, ic]) => <a key={id} href={`#${id}`} aria-label={n} aria-current={here === id || undefined}>{here === id && <motion.i layoutId="here" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}<Icon n={ic} /><span>{n}</span></a>)}
      <a className="talkto" href="#contact" aria-current={here === 'contact' || undefined}>Let's talk</a></nav>
    <button className="tbtn" type="button" aria-label={dark ? 'Use the light theme' : 'Use the dark theme'} onClick={flip}><i data-dark={dark || undefined} /></button>
    <button ref={btn} className="mbtn" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
    </div></header>
    <AnimatePresence>{open && <motion.div id="menu" className="menu" ref={box} data-lenis-prevent
      initial={{ clipPath: 'circle(0% at calc(100% - 46px) 38px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 46px) 38px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 46px) 38px)' }}
      transition={{ duration: .7, ease: [.6, 0, .15, 1] }}>
      <nav className="in" aria-label="Main"><ul>{links.map(([n, id]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{n}</a></li>)}</ul>
        <div className="mfoot"><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener">WhatsApp {phone}</a><a href={`mailto:${email}`}>{email}</a><a href={linkedin} target="_blank" rel="noopener">LinkedIn</a><a href="Syed_Wajid_Amin_Resume.pdf" download>Download resume</a></div></nav>
    </motion.div>}</AnimatePresence>
  </>;
}
