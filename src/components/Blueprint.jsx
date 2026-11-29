import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BLUEPRINT, PILLARS } from '../data/content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LAST = PILLARS.length - 1;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Where each poster comes to rest in the pile: never square to the one below.
const REST = [{ rotation: -6, x: -3, y: 2 }, { rotation: 5, x: 4, y: -1 }, { rotation: -3, x: -2, y: -3 }, { rotation: 8, x: 3, y: 2 }, { rotation: -1.5, x: 0, y: -1 }];

export default function Blueprint() {
  const root = useRef(null);
  const timeline = useRef(null);
  const range = useRef(null);
  const swipe = useRef(null);
  const [current, setCurrent] = useState(0);

  // Poster i is fully assembled at i + 1 on the timeline, so dragging the slider scrubs the collage itself.
  useGSAP(() => {
    const tl = gsap.timeline({ paused: true });
    gsap.utils.toArray('.zine').forEach((poster, i) => {
      const { x, y, rotation } = REST[i % REST.length];
      const side = i % 2 ? -1 : 1;
      tl.fromTo(poster,
        { xPercent: side * 130, yPercent: -14, rotation: rotation + side * 34, autoAlpha: 0 },
        { xPercent: x, yPercent: y, rotation, autoAlpha: 1, duration: 0.45, ease: 'power3.out' }, i + 0.15);
      tl.from(poster.querySelectorAll('.zine__piece'), {
        xPercent: (n) => [-190, 210, -60, 160, -150, 90][n % 6],
        yPercent: (n) => [-150, -90, 210, 170, 60, -220][n % 6],
        rotation: (n) => (n % 2 ? 70 : -80),
        autoAlpha: 0, duration: 0.34, stagger: 0.04, ease: 'back.out(1.3)',
      }, i + 0.42);
    });
    tl.duration(PILLARS.length);
    timeline.current = tl;
    if (calm()) { tl.progress(1 / PILLARS.length); return; }
    ScrollTrigger.create({
      trigger: root.current, start: 'top 55%', once: true,
      onEnter: () => { if (tl.time() === 0) gsap.to(tl, { time: 1, duration: 1.4, ease: 'none' }); },
    });
  }, { scope: root });

  const seek = (value, duration) => {
    gsap.to(timeline.current, { time: value + 1, duration: calm() ? 0 : duration, ease: 'power2.out', overwrite: true });
    setCurrent(Math.round(value));
  };
  const go = (index) => {
    const i = gsap.utils.clamp(0, LAST, index);
    range.current.value = i;
    seek(i, 1);
  };
  const keys = (e) => {
    const move = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    go(current + move);
  };
  const zine = PILLARS[current];

  return (
    <section className="zines" id="blueprint" ref={root}>
      <div className="container zines__head">
        <h2>{BLUEPRINT.title}</h2>
        <div>
          <h3>{BLUEPRINT.role}</h3>
          {BLUEPRINT.body.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <div className="container zines__grid">
        <div className="pile" aria-hidden="true"
          onPointerDown={(e) => { swipe.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerUp={(e) => {
            const d = e.clientX - (swipe.current ?? e.clientX);
            swipe.current = null;
            if (Math.abs(d) > 40) go(current + (d < 0 ? 1 : -1));
          }}
          onPointerCancel={() => { swipe.current = null; }}>
          {PILLARS.map((z) => (
            <div key={z.id} className={`zine zine--${z.sheet}`}>
              <div className="zine__sheet">
                <span className="zine__word">{z.name}</span>
                {z.pieces.map((src, i) => <img key={i} className={`zine__piece zine__piece--${i}`} src={src} alt="" draggable={false} />)}
                <span className="zine__issue">Stack Synthesis</span>
              </div>
            </div>
          ))}
        </div>

        <div className="zines__side">
          <div className="zines__text" aria-live="polite">
            <h3 className={`zines__name zine--${zine.sheet}`} key={`${zine.id}-n`}>{zine.name}</h3>
            <p className="zines__line" key={`${zine.id}-t`}>{zine.short}</p>
            <p key={`${zine.id}-b`}>{zine.detail}</p>
          </div>
          <label className="zines__slider">
            <span>Slide to stack the sheets</span>
            <input ref={range} type="range" min="0" max={LAST} step="0.01" defaultValue="0" onKeyDown={keys}
              aria-valuetext={`Sheet ${current + 1} of ${PILLARS.length}: ${zine.name}`}
              onInput={(e) => seek(Number(e.target.value), 0.35)}
              onPointerUp={(e) => go(Math.round(Number(e.target.value)))}
              onTouchEnd={(e) => go(Math.round(Number(e.target.value)))} />
            <span className="zines__ticks" aria-hidden="true">{PILLARS.map((z, i) => <i key={z.id} className={i <= current ? 'is-on' : ''} />)}</span>
          </label>
          <Link className="btn btn--dark zines__cta" to="/book?type=consultation">Book your Architect</Link>
        </div>
      </div>
    </section>
  );
}
