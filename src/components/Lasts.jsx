import {
  siPython, siReact, siNodedotjs, siTypescript, siPostgresql, siDocker, siKubernetes, siDjango, siVuedotjs, siFlutter,
  siTailwindcss, siGit, siRedis, siMongodb, siGraphql, siLaravel, siPhp, siGo, siRust, siKotlin, siSupabase, siSwift,
  siNextdotjs, siDotnet,
} from 'simple-icons';
import LogoLoop from './reactbits/LogoLoop.jsx';
import { BOTTLENECK } from '../data/content.js';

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

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Lasts() {
  return (
    <section className="lasts">
      <div className="container"><h2>{BOTTLENECK.stackTitle}</h2></div>
      {ROWS.map((r, i) => (
        <LogoLoop key={i} logos={r.logos} speed={still ? 0 : r.speed} direction={r.direction} gap={12} logoHeight={132}
          pauseOnHover={false} draggable={false} fadeOut={false} intro={false} ariaLabel={`Software technologies, row ${i + 1}`} />
      ))}
    </section>
  );
}
