import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { BLUEPRINT, PILLARS } from '../data/content.js';

gsap.registerPlugin(useGSAP);

function Popup({ title, className, onClose, closeLabel, closeRef, children }) {
  const win = useRef(null);
  const grab = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Steps, not a curve: windows of that era snapped open.
      gsap.from(win.current, { scale: 0.3, opacity: 0, duration: 0.28, ease: 'steps(5)' });
    });
  });

  const down = (e) => {
    if (e.target.closest('button')) return;
    const box = win.current.getBoundingClientRect();
    const desk = win.current.parentElement.getBoundingClientRect();
    const x = Number(gsap.getProperty(win.current, 'x')), y = Number(gsap.getProperty(win.current, 'y'));
    grab.current = {
      px: e.clientX, py: e.clientY, x, y,
      minX: x - (box.left - desk.left), maxX: x + (desk.right - box.right),
      minY: y - (box.top - desk.top), maxY: y + Math.max(0, desk.bottom - box.bottom),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const g = grab.current;
    if (!g) return;
    gsap.set(win.current, {
      x: gsap.utils.clamp(g.minX, Math.max(g.minX, g.maxX), g.x + e.clientX - g.px),
      y: gsap.utils.clamp(g.minY, Math.max(g.minY, g.maxY), g.y + e.clientY - g.py),
    });
  };
  const drop = () => { grab.current = null; };

  return (
    <div className={`popup ${className}`} ref={win} role="group" aria-label={title}>
      <div className="popup__bar" onPointerDown={down} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}>
        {onClose && (
          <button type="button" ref={closeRef} className="popup__x" onClick={onClose} aria-label={closeLabel}>
            <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1L9 9M9 1L1 9" /></svg>
          </button>
        )}
        <span>{title}</span>
      </div>
      <div className="popup__body">{children}</div>
    </div>
  );
}

export default function Blueprint() {
  const [step, setStep] = useState(0);
  const focus = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) focus.current?.focus({ preventScroll: true });
  }, [step]);
  const go = (n) => { moved.current = true; setStep(n); };
  const ad = PILLARS[step];

  return (
    <section className="blueprint" id="blueprint">
      <div className="container">
        <h2>{BLUEPRINT.title}</h2>
        <div className="desk">
          <div className="popup desk__architect">
            <div className="popup__bar"><span>{BLUEPRINT.file}</span></div>
            <div className="popup__body">
              <h3>{BLUEPRINT.role}</h3>
              {BLUEPRINT.body.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>

          {ad ? (
            <Popup key={ad.id} className={`ad ad--${ad.id}`} title={`${ad.name}.exe`} closeRef={focus}
              closeLabel={`Close ${ad.name}`} onClose={() => go(step + 1)}>
              <div className="ad__art"><img src={ad.art} alt="" /></div>
              <div className="ad__copy">
                <p className="ad__hook">{ad.hook}</p>
                <h3>{ad.name}</h3>
                <p>{ad.detail}</p>
                <p className="ad__count">Pop-up {step + 1} of {PILLARS.length}. Close it to see {step < 2 ? 'the next' : 'what they add up to'}.</p>
              </div>
            </Popup>
          ) : (
            <Popup key="done" className="ad ad--done" title="Your blueprint">
              <div className="ad__copy">
                <h3 ref={focus} tabIndex={-1}>{BLUEPRINT.doneTitle}</h3>
                <ol>{PILLARS.map((p) => <li key={p.id}><b>{p.name}.</b> {p.short}</li>)}</ol>
                <div className="actions">
                  <Link className="btn btn--dark" to="/book?type=consultation">Start your Blueprint</Link>
                  <button type="button" className="btn btn--line" onClick={() => go(0)}>Reopen the pop-ups</button>
                </div>
              </div>
            </Popup>
          )}
        </div>
      </div>
    </section>
  );
}
