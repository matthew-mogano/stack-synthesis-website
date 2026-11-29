import { useEffect, useRef } from 'react';

// "Dissolving Assembly": a circle forms, holds, then its outline breaks into strands.
// Each strand straightens into a line, travels, and curls up into the next circle.
// Seeded, so every visit plays the same piece. The idea is written up in docs/dissolving-assembly.md.
const PARAMS = { seed: 1977, area: 26000, maxNodes: 60, reach: [90, 210], grow: 0.9, hold: [0.6, 2.2], dissolve: 0.8, travel: 1.5 };

function seeded(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ease = (t) => 1 - (1 - t) ** 3;
const TAU = Math.PI * 2;

export default function NodeField({ paused }) {
  const ref = useRef(null);
  const pausedRef = useRef(paused);
  const wake = useRef(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    wake.current();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(canvas);
    const colours = [css.getPropertyValue('--color-neon-ice'), css.getPropertyValue('--color-neon-blue'), css.getPropertyValue('--color-accent')];
    let W, H, rnd, nodes, strands, raf = 0, last = 0, visible = true;
    const between = ([a, b]) => a + (b - a) * rnd();

    const addNode = (x, y, tint) => nodes.push({ x, y, r: 3 + rnd() ** 2 * 13, tint, phase: 'grow', t: 0, hold: between(PARAMS.hold) });
    const limit = () => Math.min(PARAMS.maxNodes, Math.max(14, (W * H) / PARAMS.area));

    const scatter = (n) => {
      const population = nodes.length + strands.length;
      const count = population > limit() ? 1 : 2 + Math.floor(rnd() * 2);
      const base = rnd() * TAU;
      for (let i = 0; i < count; i++) {
        const angle = base + (i / count) * TAU + (rnd() - 0.5) * 0.8;
        const d = between(PARAMS.reach);
        const x = n.x + Math.cos(angle) * d, y = n.y + Math.sin(angle) * d;
        if (x < 10 || y < 10 || x > W - 10 || y > H - 10) continue;
        strands.push({ x: n.x, y: n.y, r: n.r, angle, d, tint: rnd() < 0.15 ? Math.floor(rnd() * 3) : n.tint, t: 0 });
      }
    };

    const step = (dt) => {
      for (const n of nodes) {
        n.t += dt;
        if (n.phase === 'grow' && n.t > PARAMS.grow) { n.phase = 'hold'; n.t = 0; }
        else if (n.phase === 'hold' && n.t > n.hold) { n.phase = 'dissolve'; n.t = 0; scatter(n); }
        else if (n.phase === 'dissolve' && n.t > PARAMS.dissolve) n.dead = true;
      }
      for (const s of strands) {
        s.t += dt / PARAMS.travel;
        if (s.t >= 1) { s.dead = true; addNode(s.x + Math.cos(s.angle) * s.d, s.y + Math.sin(s.angle) * s.d, s.tint); }
      }
      nodes = nodes.filter((n) => !n.dead);
      strands = strands.filter((s) => !s.dead);
      while (nodes.length + strands.length < limit() * 0.6) addNode(rnd() * W, rnd() * H, Math.floor(rnd() * 3));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1.2;
      for (const n of nodes) {
        const k = n.phase === 'grow' ? ease(n.t / PARAMS.grow) : 1;
        const out = n.phase === 'dissolve' ? Math.min(1, n.t / PARAMS.dissolve) : 0;
        ctx.strokeStyle = ctx.fillStyle = colours[n.tint];
        ctx.globalAlpha = 0.5 * k * (1 - out);
        // The outline opens into arcs as it dissolves.
        const arcs = out ? 5 : 1;
        for (let i = 0; i < arcs; i++) {
          const a = (i / arcs) * TAU;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * (k + out * 0.5), a, a + (TAU / arcs) * (1 - out));
          ctx.stroke();
        }
        ctx.globalAlpha = 0.65 * k * (1 - out);
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(1.2, n.r * 0.2), 0, TAU);
        ctx.fill();
      }
      for (const s of strands) {
        const head = ease(Math.min(1, s.t * 1.25)), tail = ease(Math.max(0, s.t * 1.6 - 0.6));
        const c = Math.cos(s.angle), q = Math.sin(s.angle);
        const from = s.r + (s.d - s.r) * tail, to = s.r + (s.d - s.r) * head;
        ctx.strokeStyle = ctx.fillStyle = colours[s.tint];
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.moveTo(s.x + c * from, s.y + q * from);
        ctx.lineTo(s.x + c * to, s.y + q * to);
        ctx.stroke();
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(s.x + c * to, s.y + q * to, 1.7, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      raf = 0;
      step(Math.min(0.05, last ? (now - last) / 1000 : 0.016));
      last = now;
      draw();
      if (visible && !pausedRef.current) raf = requestAnimationFrame(frame);
    };
    wake.current = () => {
      if (!raf && visible && !pausedRef.current) { last = 0; raf = requestAnimationFrame(frame); }
    };

    const start = () => {
      const dpr = Math.min(1.5, devicePixelRatio);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rnd = seeded(PARAMS.seed); nodes = []; strands = [];
      for (let i = 0; i < 90; i++) step(0.05);
      draw();
      wake.current();
    };
    const resize = new ResizeObserver(start);
    resize.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake.current(); });
    io.observe(canvas);
    return () => { resize.disconnect(); io.disconnect(); cancelAnimationFrame(raf); wake.current = () => {}; };
  }, []);

  return <canvas ref={ref} className="nodefield" aria-hidden="true" />;
}
