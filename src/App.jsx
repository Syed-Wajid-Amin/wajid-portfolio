import { useEffect, useState } from 'react';
import { sites } from './data.js';
import Hero from './sections/Hero.jsx';
import Numbers from './sections/Numbers.jsx';
import Work from './sections/Work.jsx';
import Lamona from './sections/Lamona.jsx';
import Reviews from './sections/Reviews.jsx';
import Skills from './sections/Skills.jsx';
import Experience from './sections/Experience.jsx';
import Ask from './sections/Ask.jsx';
import Contact from './sections/Contact.jsx';
import Chat from './sections/Chat.jsx';

export default function App() {
  const [site, setSite] = useState(sites[0]);
  const [chat, setChat] = useState({ open: false, ask: null });
  useEffect(() => {
    ['--ground', '--on', '--btn', '--btn-on'].forEach((k, i) => document.documentElement.style.setProperty(k, site.skin[i]));
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', site.skin[0]);
  }, [site]);
  const ask = q => setChat({ open: true, ask: q ? { q, at: Date.now() } : null });
  return <>
    <Hero site={site} setSite={setSite} ask={ask} />
    <main>
      <Numbers />
      <Work />
      <Lamona />
      <Reviews />
      <Skills />
      <Experience />
      <Ask ask={ask} />
    </main>
    <Contact />
    <Chat state={chat} setState={setChat} />
  </>;
}
