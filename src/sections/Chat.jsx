import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { whatsapp } from '../data.js';
import quick from '../quick.js';
import Icon from './Icon.jsx';
import '../styles/chat.css';

const hello = { role: 'assistant', content: "Hi, I'm the AI version of Wajid. Ask me about his Shopify and WordPress work, in any language." };
export default function Chat({ state, setState }) {
  const [log, setLog] = useState([hello]), [text, setText] = useState(''), [busy, setBusy] = useState(false);
  const end = useRef(null), box = useRef(null), opener = useRef(null), lock = useRef(false), logRef = useRef(log);
  logRef.current = log;
  const [deep, setDeep] = useState(false);
  useEffect(() => {
    const f = () => setDeep(scrollY > innerHeight * .8 && document.getElementById('contact').getBoundingClientRect().top > innerHeight * .75);
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  const close = () => { setState({ open: false, ask: null }); requestAnimationFrame(() => opener.current?.focus()); };
  const send = async q => {
    q = q.trim(); if (!q || lock.current) return;
    lock.current = true; setBusy(true); setText('');
    const next = [...logRef.current, { role: 'user', content: q }]; setLog(next);
    let content;
    try {
      const r = await fetch('api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next.slice(1).map(({ role, content }) => ({ role, content })) }) });
      if (r.status === 429) content = 'That was a lot of questions in a short time. Try again in a few minutes, or email syedwajid2214@gmail.com.';
      else if (r.ok) content = (await r.json()).text;
    } catch { /* offline or preview: fall through to the built-in answers */ }
    setLog(l => [...l, { role: 'assistant', content: content || quick(q) }]); setBusy(false); lock.current = false;
  };
  useEffect(() => { if (state.open) box.current?.focus({ preventScroll: true }); }, [state.open]);
  useEffect(() => { if (state.ask) send(state.ask.q); }, [state.ask]);
  useEffect(() => { end.current?.scrollTo({ top: end.current.scrollHeight, behavior: 'smooth' }); }, [log, busy, state.open]);
  return <>
    <a className="wabtn" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon n="wa" /></a>
    <AnimatePresence>{state.open && <motion.div className="chat" role="dialog" aria-label="Chat with Wajid's AI" onKeyDown={e => e.key === 'Escape' && close()}
      initial={{ opacity: 0, y: 40, scale: .94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .96 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
      <div className="chead"><img src="img/wajid.webp" alt="" width="40" height="40" /><div><b>Wajid's AI</b><small>An assistant, not Wajid himself</small></div>
        <button type="button" onClick={close} aria-label="Close chat">Close</button></div>
      <div className="clog" data-lenis-prevent ref={end} role="log" aria-live="polite">{log.map((m, i) => <motion.p key={i} dir="auto" className={m.role} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{m.content}</motion.p>)}
        {busy && <p className="assistant wait" aria-label="Writing"><i /><i /><i /></p>}</div>
      <form onSubmit={e => { e.preventDefault(); send(text); }}>
        <input id="chat-text" ref={box} value={text} onChange={e => setText(e.target.value)} maxLength={600} dir="auto" placeholder="Ask in any language" aria-label="Your question" autoComplete="off" />
        <button type="submit" disabled={busy || !text.trim()}>Send</button></form>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>{!state.open && deep && <motion.button ref={opener} className="btn launcher" type="button" onClick={() => setState({ open: true, ask: null })} initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }}>Ask my AI<Icon n="chat" /></motion.button>}</AnimatePresence>
  </>;
}
