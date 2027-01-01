import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { email, linkedin } from '../data.js';
import '../styles/contact.css';

const needs = ['A new Shopify store', 'A new WordPress site', 'A redesign', 'Speed or a repair', 'Something else'];
export default function Contact() {
  const [step, setStep] = useState(0), [need, setNeed] = useState(''), [note, setNote] = useState(''), [name, setName] = useState(''), [t, setT] = useState('Copy email');
  const form = useRef(null);
  const go = n => { setStep(n); setTimeout(() => form.current?.querySelector('textarea,input,.opts button')?.focus({ preventScroll: true }), 420); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setT('Email copied'); } catch { setT('Select the address to copy it'); }
    setTimeout(() => setT('Copy email'), 2500);
  };
  const mail = `mailto:${email}?subject=${encodeURIComponent(`${need || 'A project'}${name ? `, from ${name}` : ''}`)}&body=${encodeURIComponent(`Hi Wajid,\n\nI need: ${need}\n\n${note}\n\n${name}`)}`;
  const back = <button className="back" type="button" onClick={() => go(step - 1)}>Back</button>;
  const steps = [
    <><h3>What do you need?</h3><div className="opts">{needs.map(n => <button key={n} type="button" aria-pressed={n === need} onClick={() => { setNeed(n); go(1); }}>{n}</button>)}</div></>,
    <><label htmlFor="note">Tell me about it</label><textarea id="note" rows="5" maxLength={1200} value={note} onChange={e => setNote(e.target.value)} placeholder="Your site address, what is wrong or what you want built" />
      <div className="next"><button className="btn" type="button" disabled={!note.trim()} onClick={() => go(2)}>Next</button>{back}</div></>,
    <><label htmlFor="who">Your name</label><input id="who" value={name} maxLength={80} autoComplete="name" onChange={e => setName(e.target.value)} />
      <p className="hint">This opens your email app with the message written. Nothing is sent until you press send there.</p>
      <div className="next"><a className="btn" href={mail}>Open the email</a>{back}</div></>
  ];
  return <footer className="talk" id="contact"><div className="in">
    <div className="tk"><div><h2>Send me the hard one.</h2>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <div className="go"><button className="btn line" type="button" onClick={copy}>{t}</button><a className="btn line" href="Syed_Wajid_Amin_Resume.pdf" download>Download resume</a><a className="btn line" href={linkedin} target="_blank" rel="noopener">LinkedIn</a></div></div>
      <div className="ask3" ref={form} role="group" aria-label="Describe your project">
        <div className="bar3" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label={`Step ${step + 1} of 3`}><motion.i animate={{ scaleX: (step + 1) / 3 }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }} /></div>
        <AnimatePresence mode="wait" initial={false}><motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: .22 }}>{steps[step]}</motion.div></AnimatePresence></div></div>
    <div className="foot"><span>Syed Wajid Amin, Karachi, Pakistan (UTC+5)</span><a href="#top">Back to top</a></div>
  </div></footer>;
}
