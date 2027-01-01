import { useEffect, useState } from 'react';
import { sites } from './data.js';
import Trip from './sections/Trip.jsx';
import Menu from './sections/Menu.jsx';
import Numbers from './sections/Numbers.jsx';
import Work from './sections/Work.jsx';
import Busters from './sections/Busters.jsx';
import Cases from './sections/Cases.jsx';
import Reels from './sections/Reels.jsx';
import Reviews from './sections/Reviews.jsx';
import Services from './sections/Services.jsx';
import Experience from './sections/Experience.jsx';
import Ask from './sections/Ask.jsx';
import Contact from './sections/Contact.jsx';
import Cursor from './sections/Cursor.jsx';
import Tunnel from './sections/Tunnel.jsx';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Chat from './sections/Chat.jsx';

// The opening: a curtain in the colours of the six sites, once per visit.
const seen = (() => { try { const s = sessionStorage.getItem('in'); sessionStorage.setItem('in', '1'); return s; } catch { return null; } })();
const first = !seen && !matchMedia('(prefers-reduced-motion:reduce)').matches;

export default function App() {
  const [site, setSite] = useState(sites[0]);
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState({ open: false, ask: null });
  useEffect(() => {
    ['--ground', '--on', '--btn', '--btn-on'].forEach((k, i) => document.documentElement.style.setProperty(k, site.skin[i]));
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', site.skin[0]);
  }, [site]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const l = window.lenis = new Lenis({ autoRaf: true, lerp: .11, anchors: true });
    return () => { l.destroy(); delete window.lenis; };
  }, []);
  const ask = q => setChat({ open: true, ask: q ? { q, at: Date.now() } : null });
  return <>
    {first && <div className="curtain" aria-hidden="true">{sites.map((s, i) => <i key={s.id} style={{ background: s.skin[0], animationDelay: `${.1 + i * .07}s` }} />)}</div>}
    <Menu open={menu} setOpen={setMenu} />
    <div inert={menu}>
    <main>
      <Trip site={site} setSite={setSite} ask={ask} late={first ? .55 : .05} />
      <Numbers />
      <Reels />
      <Services />
      <Work />
      <Busters />
      <Cases />
      <Tunnel />
      <Reviews />
      <Experience />
      <Ask ask={ask} />
    </main>
    <Contact />
    <Cursor />
    <Chat state={chat} setState={setChat} />
    </div>
  </>;
}
