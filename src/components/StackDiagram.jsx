// The logo's stacked layers, opened up to show the three stages of the work.
const LAYERS = [
  { y: 390, key: 'find', label: 'Reclaim' },
  { y: 270, key: 'design', label: 'Rebuild' },
  { y: 150, key: 'deliver', label: 'Redesign' },
];
const rhombus = (y) => `M220 ${y - 108}L396 ${y}L220 ${y + 108}L44 ${y}Z`;

export default function StackDiagram() {
  return (
    <svg className="stack diagram" viewBox="0 0 640 540" role="img"
      aria-label="Diagram of three stacked layers, from the top down: redesign, rebuild, reclaim">
      {LAYERS.map(({ y, key, label }) => (
        <g key={key} className={`stack__layer stack__layer--${key}`}>
          <path className="stack__gap" d={rhombus(y)} />
          <path className="stack__face" d={rhombus(y)} />
          <path className="stack__lead" d={`M428 ${y}H458`} />
          <text x="470" y={y + 8}>{label}</text>
        </g>
      ))}
    </svg>
  );
}
