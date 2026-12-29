import { useEffect, useState } from 'react';
import { sites } from './data.js';
import Hero from './sections/Hero.jsx';
import Menu from './sections/Menu.jsx';
import Statement from './sections/Statement.jsx';
import Numbers from './sections/Numbers.jsx';
import Work from './sections/Work.jsx';
import Busters from './sections/Busters.jsx';
import Cases from './sections/Cases.jsx';
import Reels from './sections/Reels.jsx';
import Reviews from './sections/Reviews.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Ask from './sections/Ask.jsx';
import Contact from './sections/Contact.jsx';
import Chat from './sections/Chat.jsx';

export default function App() {
  const [site, setSite] = useState(sites[0]);
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState({ open: false, ask: null });
  useEffect(() => {
    ['--ground', '--on', '--btn', '--btn-on'].forEach((k, i) => document.documentElement.style.setProperty(k, site.skin[i]));
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', site.skin[0]);
  }, [site]);
  const ask = q => setChat({ open: true, ask: q ? { q, at: Date.now() } : null });
  return <>
    <Menu open={menu} setOpen={setMenu} />
    <div inert={menu}>
    <Hero site={site} setSite={setSite} ask={ask} />
    <main>
      <Statement />
      <Numbers />
      <Work />
      <Busters />
      <Cases />
      <Reels />
      <Reviews />
      <Skills />
      <Experience />
      <Ask ask={ask} />
    </main>
    <Contact />
    <Chat state={chat} setState={setChat} />
    </div>
  </>;
}
