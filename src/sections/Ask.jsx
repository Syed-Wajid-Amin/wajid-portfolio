import '../styles/ask.css';
const qs = ['Can you build a custom Shopify theme?', 'WordPress ka kitna experience hai?', '\u06A9\u06CC\u0627 \u0622\u067E \u0633\u0633\u062A \u0648\u06CC\u0628 \u0633\u0627\u0626\u0679 \u0679\u06BE\u06CC\u06A9 \u06A9\u0631\u062A\u06D2 \u06C1\u06CC\u06BA\u061F', 'Su quali progetti hai lavorato?', 'How do you keep a theme safe from updates?'];
export default function Ask({ ask }) {
  return <section className="block askme"><div className="in"><h2>Rather just ask?</h2>
    <p className="lede">My AI assistant knows my skills, projects and job history. Write in any language.</p>
    <ul>{qs.map(q => <li key={q}><button type="button" dir="auto" onClick={() => ask(q)}>{q}</button></li>)}</ul></div></section>;
}
