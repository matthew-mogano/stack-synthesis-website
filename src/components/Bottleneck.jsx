import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOTTLENECK } from '../data/content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GHOSTS = Array.from({ length: 9 }, (_, i) => i);

function Glyph() {
  return (
    <svg className="crash__glyph" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" /><path d="M15 15L33 33M33 15L15 33" />
    </svg>
  );
}

export default function Bottleneck() {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // One small error freezes, trails copies of itself, then swallows the screen.
      const win = root.current.querySelector('.crash__window');
      const stage = root.current.querySelector('.crash__stage');
      // Offsets from the stage's edges. Separate variables, because browsers collapse equal inset() values.
      const gap = (f) => () => `${f(stage.getBoundingClientRect(), win.getBoundingClientRect())}px`;
      const ghosts = gsap.utils.toArray('.crash__ghost').reverse();
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.crash', start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true } });
      ghosts.forEach((el, i) => tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ease: 'none', immediateRender: true }, 0.08 + i * 0.04));
      tl.fromTo('.crash__void', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: 'none' }, 0.5)
        .fromTo('.crash__void',
          { '--t': gap((s, w) => w.top - s.top), '--r': gap((s, w) => s.right - w.right), '--b': gap((s, w) => s.bottom - w.bottom), '--l': gap((s, w) => w.left - s.left) },
          { '--t': '0px', '--r': '0px', '--b': '0px', '--l': '0px', duration: 0.45, ease: 'power2.in' }, 0.55)
        .from('.crash__inside', { autoAlpha: 0, scale: 0.85, duration: 0.18, ease: 'none' }, 0.86)
        .to({}, { duration: 0.12 });

      gsap.from('.chapters__fill', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.chapters__list', start: 'top 60%', end: 'bottom 60%', scrub: 0.3 } });
      gsap.utils.toArray('.chapter').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 68%', end: 'max', toggleClass: 'is-lit' });
      });
      root.current.classList.add('is-live');
      return () => root.current?.classList.remove('is-live');
    });
  }, { scope: root });

  return (
    <section className="bottleneck" id="bottleneck" ref={root}>
      <div className="crash">
        <div className="crash__stage">
          {GHOSTS.map((i) => (
            <div key={i} className="crash__ghost" style={{ '--i': GHOSTS.length - i }} aria-hidden="true"><span>Error</span></div>
          ))}
          <div className="crash__window">
            <div className="crash__bar"><span>Error</span><i aria-hidden="true">×</i></div>
            <div className="crash__body">
              <Glyph />
              <h2>{BOTTLENECK.title}</h2>
            </div>
          </div>
          <div className="crash__void" aria-hidden="true"><p className="crash__inside">{BOTTLENECK.sub}</p></div>
        </div>
      </div>

      <div className="chapters">
        <div className="container chapters__grid">
          <div className="chapters__head">
            <h3>{BOTTLENECK.sub}</h3>
            <p>{BOTTLENECK.closing}</p>
          </div>
          <div className="chapters__list">
            <span className="chapters__line" aria-hidden="true"><span className="chapters__fill" /></span>
            <ol>
            {BOTTLENECK.chapters.map((c) => (
              <li key={c.numeral} className="chapter">
                <span className="chapter__numeral" aria-hidden="true">{c.numeral}</span>
                <div>
                  <h4>Chapter {c.numeral}: {c.name}</h4>
                  <p className="chapter__quote">“{c.quote}”</p>
                  <p>{c.text}</p>
                  <p className="chapter__fault"><b>{c.label}:</b> {c.fault}</p>
                </div>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
