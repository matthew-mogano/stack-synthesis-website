import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProcessSketch from '../components/ProcessSketch.jsx';
import { PROCESS } from '../data/content.js';
import '../process.css';

function Sheet({ id }) {
  return <div className={`sheet-paper sheet-paper--${id}`}><ProcessSketch id={id} /></div>;
}

export default function Process() {
  const root = useRef(null);

  // Each drawing is pencilled once, as its step arrives. The words never hide.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const el = root.current;
    el.classList.add('is-drawing');
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-drawn'); watch.unobserve(e.target); }
    }), { threshold: 0.3 });
    el.querySelectorAll('.sheet-paper').forEach((s) => watch.observe(s));
    return () => { watch.disconnect(); el.classList.remove('is-drawing'); };
  }, []);

  return (
    <div className="process" ref={root}>
      <svg width="0" height="0" className="process__defs" aria-hidden="true">
        <filter id="graphite" x="-2%" y="-5%" width="104%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="wave" />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="3" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.9" result="grain" />
          <feComposite in="rough" in2="grain" operator="in" />
        </filter>
      </svg>

      <section className="process__hero">
        <div className="container">
          <h1>
            <span>{PROCESS.title[0]}</span>{' '}
            <span className="strip"><b className="tape">{PROCESS.title[1]}</b></span>
          </h1>
          <p className="process__lead">{PROCESS.lead}</p>
          <nav className="process__index" aria-label="The five steps">
            {PROCESS.steps.map((s) => (
              <a key={s.id} href={`#step-${s.id}`}>
                <Sheet id={s.id} />
                <span className="tape">{s.numeral}. {s.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {PROCESS.steps.map((s) => (
        <section key={s.id} className="step" id={`step-${s.id}`}>
          <div className="container step__grid">
            <div className="step__text">
              <h2 className="strip"><span className="tape">Step {s.numeral}: {s.name}</span></h2>
              <div className="strip step__line"><p className="tape">{s.line}</p></div>
              <div className="strip step__body"><p className="tape tape--wide">{s.body}</p></div>
              <div className="strip step__get"><p className="tape tape--blue"><b>You get:</b> {s.get}</p></div>
            </div>
            <Sheet id={s.id} />
          </div>
        </section>
      ))}

      <section className="process__close">
        <div className="container">
          <h2><span>{PROCESS.closing[0]}</span>{' '}<span className="strip"><b className="tape">{PROCESS.closing[1]}</b></span></h2>
          <div className="actions">
            <Link className="btn" to="/#blueprint">Start With Your Idea</Link>
            <Link className="btn btn--paper" to="/book?type=consultation">Book an Architect</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
