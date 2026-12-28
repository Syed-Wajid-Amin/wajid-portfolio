import { useState } from 'react';
import { reviews } from '../data.js';
import '../styles/reviews.css';

// Infinite loop: the list is drawn twice and the track slides by exactly half its width.
export default function Reviews() {
  const [stop, setStop] = useState(false);
  if (!reviews.length) return null;
  const set = Array.from({ length: Math.ceil(6 / reviews.length) }, () => reviews).flat();
  const Card = ({ r, copy }) => <li aria-hidden={copy || undefined}>
    {r.video ? <video src={r.video} poster={r.poster} muted loop autoPlay playsInline controls={!copy} tabIndex={copy ? -1 : 0} /> : <blockquote>{r.quote}</blockquote>}
    <p><b>{r.name}</b> {r.role}</p></li>;
  return <section className="block reviews" id="reviews">
    <div className="in rh"><h2>What clients say</h2><button className="btn solid" type="button" onClick={() => setStop(!stop)}>{stop ? 'Play loop' : 'Pause loop'}</button></div>
    <div className="loop"><ul style={{ animationPlayState: stop ? 'paused' : undefined, animationDuration: `${set.length * 7}s` }}>
      {set.map((r, i) => <Card key={i} r={r} copy={i >= reviews.length} />)}{set.map((r, i) => <Card key={'c' + i} r={r} copy />)}</ul></div>
  </section>;
}
