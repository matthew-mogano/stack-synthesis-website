import { useEffect, useRef, useState } from 'react';
import StackDiagram from './StackDiagram.jsx';
import { PILLARS } from '../data/content.js';

export default function HoloStack({ paused }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const latest = useRef({ paused, active: null });
  const [active, setActive] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let gone = false;
    // three.js loads separately so the words are never held up by it.
    import('./holoScene.js').then(({ createHoloScene }) => {
      if (gone) return;
      scene.current = createHoloScene(canvas.current, {
        reduced: latest.current.paused,
        onPick: (i) => setActive((a) => (a === i ? null : i)),
      });
      scene.current.select(latest.current.active);
      scene.current.pause(latest.current.paused);
    }).catch(() => { if (!gone) setFailed(true); });
    return () => { gone = true; scene.current?.destroy(); scene.current = null; };
  }, []);

  useEffect(() => {
    latest.current = { paused, active };
    scene.current?.select(active);
    scene.current?.pause(paused);
  }, [active, paused]);

  const item = active === null ? null : PILLARS[active];
  return (
    <div className="holo">
      {failed ? <StackDiagram /> : <canvas ref={canvas} className="holo__canvas" aria-hidden="true" />}
      <div className="holo__keys" role="group" aria-label="The three layers of our work">
        {PILLARS.map((p, i) => (
          <button key={p.id} type="button" className={`holo__key holo__key--${p.id}`} aria-pressed={active === i}
            onClick={() => setActive(active === i ? null : i)}>{p.name}</button>
        ))}
      </div>
      <p className="holo__detail" aria-live="polite">{item ? item.detail : 'Select a layer, or drag the stack to turn it.'}</p>
    </div>
  );
}
