import { skills } from '../data.js';
import '../styles/skills.css';
export default function Skills() {
  return <section className="block" id="skills"><div className="in"><h2>What I work with</h2>
    <dl className="sk">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></section>;
}
