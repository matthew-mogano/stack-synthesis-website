import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import NodeField from './NodeField.jsx';
import HoloStack from './HoloStack.jsx';
import { COMPANY } from '../data/content.js';

gsap.registerPlugin(useGSAP);

const FINAL = COMPANY.motto;
const STEM = 'The Assembly of ';
const WRONG = 'Software';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Hero() {
  const root = useRef(null);
  const typed = useRef(null);
  const [paused, setPaused] = useState(still);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const el = typed.current;
      const caret = el.nextElementSibling;
      const state = { n: 0 };
      const put = (text) => () => { el.textContent = text.slice(0, Math.round(state.n)); };
      const first = STEM + WRONG;
      el.textContent = '';
      gsap.timeline()
        // The note is pressed onto the printed word, then the line types itself.
        .from('.note', { y: -90, rotation: 14, scale: 1.25, autoAlpha: 0, duration: 0.55, ease: 'power3.in', delay: 0.5 })
        .to('.note', { scaleY: 0.96, duration: 0.08, yoyo: true, repeat: 1 })
        .to(state, { n: first.length, duration: 1.7, ease: 'none', onUpdate: put(first) }, '+=0.3')
        .to({}, { duration: 0.9 })
        .to(state, { n: STEM.length, duration: 0.55, ease: 'none', onUpdate: put(first) })
        .to({}, { duration: 0.35 })
        .to(state, { n: FINAL.length, duration: 0.85, ease: 'none', onUpdate: put(FINAL) })
        .to(caret, { opacity: 0, duration: 0.01, repeat: 7, repeatDelay: 0.5, yoyo: true });
      return () => { el.textContent = FINAL; };
    });
  }, { scope: root });

  return (
    <section className="hero" ref={root}>
      <NodeField paused={paused} />
      <div className="container hero__grid">
        <div className="hero__text">
          <h1>
            <span className="visually-hidden">{COMPANY.name}</span>
            <span aria-hidden="true" className="hero__name">
              <span>Stack</span>
              <span className="hero__covered">
                <span className="hero__printed">Synthesis</span>
                <span className="note">Synthesis</span>
              </span>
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
            <Link className="btn btn--quiet" to="/#blueprint">Start your Blueprint</Link>
          </div>
        </div>
        <HoloStack paused={paused} />
      </div>
      <button type="button" className="hero__pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? 'Play motion' : 'Pause motion'}
      </button>
    </section>
  );
}
