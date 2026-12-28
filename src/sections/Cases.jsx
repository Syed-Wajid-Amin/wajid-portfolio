import { cases } from '../data.js';
import '../styles/cases.css';
export default function Cases() {
  return <section className="block" id="cases"><div className="in"><h2>Three problems I was handed</h2>
    {cases.map(c => <article className="case" key={c.title}>
      <div><h3>{c.title}</h3><p>{c.where}</p></div>
      <dl><div><dt>Problem</dt><dd>{c.problem}</dd></div><div><dt>Solution</dt><dd>{c.solution}</dd></div><div className="won"><dt>Impact</dt><dd>{c.impact}</dd></div></dl>
    </article>)}</div></section>;
}
