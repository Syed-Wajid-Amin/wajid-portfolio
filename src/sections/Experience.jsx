import { jobs } from '../data.js';
import '../styles/experience.css';
export default function Experience() {
  return <section className="block" id="experience"><div className="in"><h2>Where I've worked</h2>
    <ul className="jobs">{jobs.map(([d, t, p]) => <li key={t}><time>{d}</time><h3>{t}</h3><p>{p}</p></li>)}</ul></div></section>;
}
