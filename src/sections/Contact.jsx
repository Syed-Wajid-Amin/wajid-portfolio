import { useState } from 'react';
import { email, linkedin } from '../data.js';
import '../styles/contact.css';
export default function Contact() {
  const [t, setT] = useState('Copy email');
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setT('Email copied'); } catch { setT('Select the address to copy it'); }
    setTimeout(() => setT('Copy email'), 2500);
  };
  return <footer className="talk" id="contact"><div className="in">
    <h2>Have a store or site that needs building or fixing?</h2>
    <a className="mail" href={`mailto:${email}`}>{email}</a>
    <div className="go"><button className="btn" type="button" onClick={copy}>{t}</button>
      <a className="btn line" href="Syed_Wajid_Amin_Resume.pdf" download>Download resume</a>
      <a className="btn line" href={linkedin} target="_blank" rel="noopener">LinkedIn profile</a></div>
    <div className="foot"><span>Syed Wajid Amin, Karachi, Pakistan (UTC+5)</span><a href="#top">Back to top</a></div>
  </div></footer>;
}
