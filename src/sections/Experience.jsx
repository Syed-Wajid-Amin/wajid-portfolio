import { jobs } from '../data.js';
import '../styles/experience.css';
export default function Experience() {
  return <section className="block" id="experience"><div className="in xp">
    <div className="me"><img src="img/wajid.webp" width="330" height="401" alt="Syed Wajid Amin" loading="lazy" />
      <p>I started as an intern in 2021 and now manage client builds. I hold a BS in Computer Science from Federal Urdu University, Karachi (2026).</p></div>
    <div><h2>Where I've worked</h2><ul className="jobs">{jobs.map(([d, t, p]) =>
      <li key={t}><time>{d}</time><div><h3>{t}</h3><p>{p}</p></div></li>)}</ul></div></div></section>;
}
