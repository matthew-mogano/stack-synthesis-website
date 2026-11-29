import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SERVICES, SERVICES_DONE, SERVICES_TITLE } from '../data/content.js';

gsap.registerPlugin(useGSAP);

function Popup({ title, className, style, order = 0, onFront, onClose, closeLabel, closeRef, children }) {
  const win = useRef(null);
  const grab = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Steps, not a curve: windows of that era snapped open.
      gsap.from(win.current, { scale: 0.3, opacity: 0, duration: 0.28, delay: order * 0.12, ease: 'steps(5)' });
    });
  });

  const down = (e) => {
    if (e.target.closest('button')) return;
    const box = win.current.getBoundingClientRect();
    const desk = win.current.closest('.desk').getBoundingClientRect();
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
    <div className={`popup ${className}`} style={style} onPointerDown={onFront} ref={win} role="group" aria-label={title}>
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

// Bottom of the pile first, so the first service is on top.
const PILE = [...SERVICES].reverse();
const ALL = PILE.map((s) => s.id);

// One collage for every window still open. Each piece: [file, position]. They sit at the edges and never fill the desk.
const z = (n) => `/art/zine/${n}.webp`;
const SCENES = [
  { tint: 'sand', pieces: [[z('crane'), { right: '-2%', top: '-4%', width: '30%' }], [z('desktop'), { left: '3%', bottom: '-3%', width: '17%', rotate: '-8deg' }]] },
  { tint: 'pink', pieces: [[z('scaffold'), { left: '-2%', bottom: '-12%', width: '30%' }], [z('tv-top'), { right: '2%', top: '3%', width: '20%', rotate: '9deg' }]] },
  { tint: 'yellow', pieces: [['/art/zine/city.svg', { right: '-5%', bottom: '-4%', width: '38%' }], [z('bill-a'), { right: '8%', top: '3%', width: '13%', rotate: '-14deg' }]] },
  { tint: 'teal', pieces: [[z('clock'), { left: '-8%', bottom: '-14%', width: '46%', rotate: '6deg' }], [z('bill-c'), { right: '3%', top: '4%', width: '17%', rotate: '12deg' }]] },
  { tint: 'newsprint', pieces: [[z('crane'), { left: '-3%', bottom: '-30%', width: '34%', rotate: '-4deg' }], [z('monitor'), { right: '-2%', bottom: '-3%', width: '28%', rotate: '-6deg' }]] },
  { tint: 'orange', pieces: [['/art/cut-turbine.webp', { right: '-3%', top: '2%', width: '24%', rotate: '10deg' }], [z('keyboard'), { left: '-4%', bottom: '-4%', width: '36%', rotate: '7deg' }]] },
  { tint: 'sand', pieces: [['/art/zine/city.svg', { left: '-4%', bottom: '-3%', width: '36%' }], [z('scaffold'), { right: '-2%', bottom: '-14%', width: '26%' }], [z('tv-mid'), { right: '4%', top: '2%', width: '14%', rotate: '8deg' }]] },
];

export default function Services() {
  const [open, setOpen] = useState(ALL);
  const focus = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) { moved.current = false; focus.current?.focus({ preventScroll: true }); }
  }, [open]);
  const close = (id) => { moved.current = true; setOpen((o) => o.filter((w) => w !== id)); };
  const front = (id) => setOpen((o) => (o.at(-1) === id ? o : [...o.filter((w) => w !== id), id]));
  const scene = SCENES[ALL.length - open.length];
  const top = open.at(-1);

  return (
    <section className={`services services--${scene.tint}`} id="story">
      <div className="strip-title"><h2 className="container"><span>{SERVICES_TITLE}</span></h2></div>
      <div className="services__desk">
        <div className="services__scene" aria-hidden="true">
          {scene.pieces.map(([src, style]) => <img key={src} src={src} alt="" style={style} />)}
        </div>
        <div className="container">
          <div className="desk ads">
            {PILE.filter((s) => open.includes(s.id)).map((s) => {
              const at = ALL.indexOf(s.id);
              return (
                <Popup key={s.id} className={`ad ad--${s.id}`} style={{ '--n': at, zIndex: open.indexOf(s.id) + 1 }} order={at}
                  title={`${s.numeral}. ${s.name}`} closeRef={s.id === top ? focus : undefined} closeLabel={`Close ${s.name}`}
                  onFront={(e) => { if (!e.target.closest('button')) front(s.id); }} onClose={() => close(s.id)}>
                  <h3>{s.name}<i className="block" aria-hidden="true" /></h3>
                  <p className="ad__line">{s.title}</p>
                  <p>{s.body}</p>
                  <p className="ad__when"><b>Ideal when:</b> {s.when}</p>
                </Popup>
              );
            })}
            {!open.length && (
              <Popup className="ad ad--done" title="What we do">
                <h3 ref={focus} tabIndex={-1}>{SERVICES_DONE}</h3>
                <ol>{SERVICES.map((s) => <li key={s.id}><b>{s.name}.</b> {s.title}</li>)}</ol>
                <div className="actions">
                  <Link className="btn btn--dark" to="/book?type=consultation">Book your Architect</Link>
                  <button type="button" className="btn btn--line" onClick={() => { moved.current = true; setOpen(ALL); }}>Reopen the pop-ups</button>
                </div>
              </Popup>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
