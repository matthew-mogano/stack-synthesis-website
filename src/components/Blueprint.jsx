import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { BLUEPRINT, PILLARS } from '../data/content.js';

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

// Pictures come between the words, the way real pop-up ads pile up. Listed from the bottom of the pile to the top.
const PILE = [
  { id: 'pic-city', pic: '/art/zine/city.svg' },
  { id: 'reclaim' },
  { id: 'pic-desktop', pic: '/art/zine/desktop.webp' },
  { id: 'rebuild' },
  { id: 'pic-crane', pic: '/art/zine/crane.webp' },
  { id: 'redesign' },
];
const ALL = PILE.map((w) => w.id);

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

export default function Blueprint() {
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
    <section className={`blueprint blueprint--${scene.tint}`} id="blueprint">
      <div className="blueprint__scene" aria-hidden="true">
        {scene.pieces.map(([src, style]) => <img key={src} src={src} alt="" style={style} />)}
      </div>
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

          <div className="ads">
            {PILE.filter((w) => open.includes(w.id)).map((w) => {
              const at = ALL.indexOf(w.id), pillar = PILLARS.find((p) => p.id === w.id);
              const name = pillar?.name ?? 'picture';
              return (
                <Popup key={w.id} className={`ad ad--${w.pic ? 'pic' : w.id}`} style={{ '--n': at, zIndex: open.indexOf(w.id) + 1 }} order={at}
                  title={pillar ? `${name}.exe` : 'Picture.bmp'} closeRef={w.id === top ? focus : undefined}
                  closeLabel={`Close ${name}`} onFront={(e) => { if (!e.target.closest('button')) front(w.id); }} onClose={() => close(w.id)}>
                  {pillar
                    ? <><h3>{pillar.name}<i className="block" aria-hidden="true" /></h3><p>{pillar.detail}</p></>
                    : <img src={w.pic} alt="" draggable={false} />}
                </Popup>
              );
            })}
            {!open.length && (
              <Popup className="ad ad--done" title="Your blueprint">
                <h3 ref={focus} tabIndex={-1}>{BLUEPRINT.doneTitle}</h3>
                <ol>{PILLARS.map((p) => <li key={p.id}><b>{p.name}.</b> {p.short}</li>)}</ol>
                <div className="actions">
                  <Link className="btn btn--dark" to="/book?type=consultation">Start your Blueprint</Link>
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
