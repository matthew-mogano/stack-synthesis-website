import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import NodeField from './NodeField.jsx';
import HoloStack from './HoloStack.jsx';
import { COMPANY } from '../data/content.js';

const FINAL = COMPANY.motto;
const STEM = FINAL.slice(0, FINAL.lastIndexOf(' ') + 1);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const between = (a, b) => a + Math.random() * (b - a);

// Types, hesitates, backspaces and retypes for as long as the page is open.
function usePerpetualTyping(ref) {
  useEffect(() => {
    const el = ref.current;
    if (still()) return undefined;
    let timer, text = '';
    let floor = 0, erasing = false;
    const tick = () => {
      if (erasing) {
        text = text.slice(0, -1);
        if (text.length <= floor) { erasing = false; timer = setTimeout(tick, between(180, 520)); }
        else timer = setTimeout(tick, between(28, 60));
      } else if (text !== FINAL) {
        text = FINAL.slice(0, text.length + 1);
        timer = setTimeout(tick, Math.random() < 0.08 ? between(220, 480) : between(50, 130));
      } else {
        // Sometimes only the last word goes, sometimes the whole line.
        floor = Math.random() < 0.5 ? 0 : STEM.length;
        erasing = true;
        timer = setTimeout(tick, between(1600, 2800));
      }
      el.textContent = text;
    };
    el.textContent = '';
    timer = setTimeout(tick, 400);
    return () => { clearTimeout(timer); el.textContent = FINAL; };
  }, [ref]);
}

export default function Hero() {
  const typed = useRef(null);
  usePerpetualTyping(typed);
  const reduced = still();

  return (
    <section className="hero">
      <NodeField paused={reduced} />
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>
            <span className="visually-hidden">{COMPANY.name}</span>
            <span aria-hidden="true" className="hero__name">
              <span>Stack</span>
              <span className="note">Synthesis</span>
            </span>
          </h1>
          <p className="typed">
            <span className="visually-hidden">{FINAL}</span>
            <span className="typed__room" aria-hidden="true">{FINAL}</span>
            <span className="typed__live" aria-hidden="true"><span ref={typed}>{FINAL}</span><i className="typed__caret" /></span>
          </p>
          <p className="lead">{COMPANY.line}</p>
          <div className="actions">
            <Link className="btn" to="/book?type=consultation">Book your Architect</Link>
          </div>
        </div>
        <HoloStack paused={reduced} />
      </div>
    </section>
  );
}
