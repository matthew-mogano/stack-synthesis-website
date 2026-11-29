import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  siPython, siReact, siNodedotjs, siTypescript, siPostgresql, siDocker, siKubernetes, siDjango, siVuedotjs, siFlutter,
  siTailwindcss, siGit, siRedis, siMongodb, siGraphql, siLaravel, siPhp, siGo, siRust, siKotlin, siSupabase, siSwift,
  siNextdotjs, siDotnet,
} from 'simple-icons';
import LogoLoop from './reactbits/LogoLoop.jsx';
import { BOTTLENECK } from '../data/content.js';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Black or white mark, whichever reads better on the brand's own colour.
const inkOn = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? 'tile--dark-ink' : 'tile--light-ink';
};
const tile = (icon) => ({
  title: icon.title,
  node: (
    <span className={`tile ${inkOn(icon.hex)}`} style={{ '--tile': `#${icon.hex}` }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
      <span>{icon.title}</span>
    </span>
  ),
});
const ROWS = [
  { speed: 46, direction: 'left', logos: [siPython, siReact, siNodedotjs, siPostgresql, siDocker, siFlutter, siRedis, siLaravel].map(tile) },
  { speed: 34, direction: 'right', logos: [siTypescript, siDjango, siVuedotjs, siMongodb, siGo, siKubernetes, siGraphql, siSwift].map(tile) },
  { speed: 54, direction: 'left', logos: [siNextdotjs, siTailwindcss, siGit, siDotnet, siPhp, siSupabase, siRust, siKotlin].map(tile) },
];

export default function Bottleneck() {
  const root = useRef(null);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scrollTrigger = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
      gsap.fromTo('.cutouts__wheel', { rotation: -50 }, { rotation: 70, ease: 'none', scrollTrigger });
      gsap.fromTo('.cutouts__gear', { rotation: 60 }, { rotation: -150, ease: 'none', scrollTrigger });
    });
  }, { scope: root });

  return (
    <section className="bottleneck" id="bottleneck" ref={root}>
      <div className="container bottleneck__grid">
        <div className="bottleneck__text">
          <p className="bottleneck__sub">{BOTTLENECK.sub}</p>
          <h2>{BOTTLENECK.title}</h2>
          {BOTTLENECK.body.map((p) => <p key={p} className="bottleneck__body">{p}</p>)}
        </div>
        <div className="cutouts" aria-hidden="true">
          <svg className="cutouts__orbits" viewBox="0 0 500 560"><circle cx="250" cy="290" r="236" /><circle cx="250" cy="290" r="170" /></svg>
          <img className="cutouts__wheel" src="/art/cut-wheel.webp" width="762" height="762" alt="" loading="lazy" />
          <img className="cutouts__gear" src="/art/cut-gear.webp" width="476" height="476" alt="" loading="lazy" />
          <img className="cutouts__turbine" src="/art/cut-turbine.webp" width="481" height="668" alt="" loading="lazy" />
        </div>
      </div>
      <div className="lasts">
        <div className="container lasts__head">
          <h3>{BOTTLENECK.stackTitle}</h3>
          <button type="button" className="btn btn--quiet" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? 'Play carousel' : 'Pause carousel'}
          </button>
        </div>
        {ROWS.map((r, i) => (
          <LogoLoop key={i} logos={r.logos} speed={paused ? 0 : r.speed} direction={r.direction} gap={12} logoHeight={132}
            pauseOnHover fadeOut={false} intro={false} ariaLabel={`Software technologies, row ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}
