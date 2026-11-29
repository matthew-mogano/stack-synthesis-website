import { Fragment, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BOTTLENECK } from '../data/content.js';
import { LOGS } from '../data/log.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LEVEL = { i: 'INFO ', w: 'WARN ', e: 'ERROR' };
const ICONS = [['computer', 'My Computer'], ['folder', 'Invoices (final)'], ['folder', 'Invoices (final 2)'], ['mail', 'Inbox (4,119)'], ['notes', 'Passwords.txt'], ['trash', 'Recycle Bin']];
const Controls = () => <span className="os-controls" aria-hidden="true">{['minimize', 'maximize', 'close'].map((n) => <i key={n} style={{ backgroundImage: `url(/os/${n}.svg)` }} />)}</span>;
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
  const typed = useRef(null);
  const [time] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // One small error freezes and trails copies of itself. After the last copy the screen cuts to black: no fade.
      const ghosts = gsap.utils.toArray('.crash__ghost').reverse();
      const copies = 0.42;
      const win = root.current.querySelector('.crash__window');
      const note = typed.current;
      // The note types itself once it is on screen, and is complete by the time the first error appears.
      let timer, n = 0;
      const type = () => {
        n += 1;
        note.textContent = BOTTLENECK.hook.slice(0, n);
        if (n < BOTTLENECK.hook.length) timer = setTimeout(type, 34 + Math.random() * 50);
      };
      const finish = () => { clearTimeout(timer); n = BOTTLENECK.hook.length; note.textContent = BOTTLENECK.hook; };
      note.textContent = '';
      ScrollTrigger.create({ trigger: '.crash', start: 'top 45%', once: true, onEnter: () => { if (!n) type(); } });
      ScrollTrigger.create({
        trigger: '.crash', start: 'top top', end: 'bottom bottom',
        onUpdate: ({ progress }) => {
          ghosts.forEach((el, i) => { el.style.visibility = progress > 0.34 + (i / ghosts.length) * copies ? 'visible' : 'hidden'; });
          const error = progress > 0.22;
          if (error && n < BOTTLENECK.hook.length) finish();
          win.style.visibility = error ? 'visible' : 'hidden';
          root.current.classList.toggle('is-crashed', progress > 0.34 + copies + 0.04);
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
        finish();
        win.style.visibility = '';
        section.classList.remove('is-live', 'is-crashed');
        ghosts.forEach((el) => { el.style.visibility = ''; });
      };
    });
  }, { scope: root });

  return (
    <section className="bottleneck" id="bottleneck" ref={root}>
      <div className="crash">
        <div className="crash__stage">
          <ul className="os-icons" aria-hidden="true">
            {ICONS.map(([icon, label]) => <li key={label}><img src={`/os/${icon}.svg`} width="48" height="48" alt="" /><span>{label}</span></li>)}
          </ul>
          <div className="notepad">
            <p><span className="visually-hidden">{BOTTLENECK.hook}</span><span aria-hidden="true"><span ref={typed}>{BOTTLENECK.hook}</span><i className="notepad__caret" /></span></p>
          </div>
          <div className="taskbar" aria-hidden="true">
            <b><img src="/brand/logo-mark.png" width="24" height="23" alt="" />Start</b>
            <span>Untitled - Notepad</span>
            <time>{time}</time>
          </div>
          {GHOSTS.map((i) => (
            <div key={i} className="crash__ghost" style={{ '--i': GHOSTS.length - i }} aria-hidden="true"><span>Error<Controls /></span></div>
          ))}
          <div className="crash__window">
            <div className="crash__bar"><span>Error</span><Controls /></div>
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
