import { Fragment, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOTTLENECK } from '../data/content.js';
import { LOGS } from '../data/log.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LEVEL = { i: 'INFO ', w: 'WARN ', e: 'ERROR' };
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
      // One small error freezes and trails copies of itself. After the last copy the screen cuts to black: no fade.
      const ghosts = gsap.utils.toArray('.crash__ghost').reverse();
      const copies = 0.55;
      ScrollTrigger.create({
        trigger: '.crash', start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => {
          ghosts.forEach((el, i) => { el.style.visibility = progress > 0.06 + (i / ghosts.length) * copies ? 'visible' : 'hidden'; });
          root.current.classList.toggle('is-crashed', progress > 0.06 + copies + 0.04);
        },
        onRefresh: (self) => self.vars.onUpdate(self),
      });
      // Console lines print one by one as they are scrolled through.
      const lines = gsap.utils.toArray('.log li, .event');
      const print = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-printed'); print.unobserve(e.target); }
      }), { rootMargin: '0px 0px -12% 0px' });
      lines.forEach((el) => print.observe(el));
      root.current.classList.add('is-live');
      const section = root.current;
      return () => {
        print.disconnect();
        section.classList.remove('is-live', 'is-crashed');
        ghosts.forEach((el) => { el.style.visibility = ''; });
      };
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
          <div className="crash__void"><p className="crash__inside">{BOTTLENECK.crash}<i className="block" aria-hidden="true" /></p></div>
        </div>
      </div>

      <div className="chapters">
        <div className="container chapters__grid">
          <div className="chapters__head">
            <h3>{BOTTLENECK.sub}<i className="block" aria-hidden="true" /></h3>
            <p>{BOTTLENECK.closing}</p>
          </div>
          <div className="console">
            {BOTTLENECK.chapters.map((c, n) => (
              <Fragment key={c.event}>
                <ul className="log" aria-hidden="true">
                  {LOGS[n].map((line, i) => (
                    <li key={i} className={`log--${line[0]}`}>
                      <span>{String(1 + i + LOGS.slice(0, n).flat().length).padStart(4, '0')}</span>
                      <b>{LEVEL[line[0]]}</b>
                      <code>{line.slice(2)}</code>
                    </li>
                  ))}
                </ul>
                <article className="event">
                  <h4>Event {c.event}: {c.name}</h4>
                  <p className="event__quote">“{c.quote}”</p>
                  <p>{c.text}</p>
                  <p className="event__fault"><b>{c.label}:</b> {c.fault}</p>
                </article>
              </Fragment>
            ))}
            <p className="console__end" aria-hidden="true">&gt; <i className="block" /></p>
          </div>
        </div>
      </div>
    </section>
  );
}
