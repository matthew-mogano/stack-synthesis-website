import { useEffect, useRef } from 'react';

// "Plumb and Drift": a drafting grid that sways like paper, and comes true around the pointer.
// On it, plans are drawn: a wall is divided, then each part again, three times over, held, and let go.
// Seeded, so every visit plays the same piece. The idea is written up in docs/plumb-and-drift.md.
const PARAMS = { seed: 1851, cell: 32, sway: 11, settle: 230, plans: [1, 4], area: 320000, pace: 15, hold: [3, 6], fade: 2.2, overrun: 0.35, fps: 40 };

function seeded(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const TAU = Math.PI * 2;

export default function DraftField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(canvas);
    const INK = { fine: css.getPropertyValue('--about-line'), main: css.getPropertyValue('--about-main'), draw: css.getPropertyValue('--color-cut'), mark: css.getPropertyValue('--color-accent') };
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const C = PARAMS.cell;
    let W = 0, H = 0, cols = 0, rows = 0, rnd, waves, plans = [], grid = new Float32Array(0), time = 0, raf = 0, last = 0, visible = true;
    const pointer = { x: 0, y: 0, strength: 0, target: 0 };
    const between = ([a, b]) => a + (b - a) * rnd();
    const whole = (a, b) => Math.floor(between([a, b + 1]));

    // Where a point of the true grid is at this moment.
    const place = (x, y, out, i) => {
      let dx = 0, dy = 0;
      for (const w of waves) {
        const s = Math.sin(x * w.kx + y * w.ky + time * w.speed + w.phase);
        dx += s * w.ax; dy += s * w.ay;
      }
      if (pointer.strength > 0.01) {
        const d = ((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / (PARAMS.settle * PARAMS.settle);
        const k = 1 - pointer.strength * Math.exp(-d * 1.6);
        dx *= k; dy *= k;
      }
      out[i] = x + dx; out[i + 1] = y + dy;
    };
    const p = [0, 0];

    // A straight line on the true grid, sampled finely enough to follow the sway.
    const trace = (x1, y1, x2, y2) => {
      const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / (C * 0.75)));
      for (let i = 0; i <= n; i++) {
        place(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, p, 0);
        if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
      }
    };

    const makePlan = () => {
      const w = Math.min(cols - 2, whole(8, 15)), h = Math.min(rows - 2, whole(6, 10));
      if (w < 5 || h < 5) return null;
      let x = 0, y = 0;
      for (let tries = 0; tries < 14; tries++) {
        x = whole(1, cols - w - 1); y = whole(1, rows - h - 1);
        if (!plans.some((o) => x < o.x + o.w + 1 && o.x < x + w + 1 && y < o.y + o.h + 1 && o.y < y + h + 1)) break;
        if (tries === 13) return null;
      }
      const strokes = [];
      const line = (x1, y1, x2, y2, kind, overrun = PARAMS.overrun) => {
        const l = Math.hypot(x2 - x1, y2 - y1) || 1, ux = ((x2 - x1) / l) * overrun, uy = ((y2 - y1) / l) * overrun;
        strokes.push({ kind, x1: (x1 - ux) * C, y1: (y1 - uy) * C, x2: (x2 + ux) * C, y2: (y2 + uy) * C, len: l });
      };
      line(x, y, x + w, y, 'wall'); line(x + w, y, x + w, y + h, 'wall'); line(x + w, y + h, x, y + h, 'wall'); line(x, y + h, x, y, 'wall');
      // Three generations of division: each part is redrawn, rebuilt, reclaimed.
      const divide = (a, b, u, v, depth) => {
        if (!depth || (u < 4 && v < 4)) return;
        const upright = u === v ? rnd() < 0.5 : u > v;
        if ((upright ? u : v) < 4) return;
        const cut = whole(2, (upright ? u : v) - 2);
        const door = rnd() < 0.7;
        if (upright) {
          line(a + cut, b, a + cut, b + v, 'part', 0.12);
          if (door) strokes.push({ kind: 'door', cx: (a + cut) * C, cy: (b + v) * C, r: C, from: Math.PI, to: Math.PI * 1.5, len: 1.6 });
          divide(a, b, cut, v, depth - 1); divide(a + cut, b, u - cut, v, depth - 1);
        } else {
          line(a, b + cut, a + u, b + cut, 'part', 0.12);
          if (door) strokes.push({ kind: 'door', cx: a * C, cy: (b + cut) * C, r: C, from: Math.PI * 1.5, to: TAU, len: 1.6 });
          divide(a, b, u, cut, depth - 1); divide(a, b + cut, u, v - cut, depth - 1);
        }
      };
      divide(x, y, w, h, 3);
      line(x, y + h + 0.65, x + w, y + h + 0.65, 'size', 0);
      line(x - 0.65, y, x - 0.65, y + h, 'size', 0);
      let at = 0;
      strokes.forEach((s) => { s.at = at; at += s.len * (s.kind === 'part' ? 0.8 : 1); });
      return { x, y, w, h, strokes, drawn: 0, total: at + 2, hold: between(PARAMS.hold), age: 0, out: 0 };
    };

    const step = (dt) => {
      time += dt;
      pointer.strength += (pointer.target - pointer.strength) * (1 - Math.exp(-dt * 4));
      for (const q of plans) {
        if (q.drawn < q.total) q.drawn += dt * PARAMS.pace;
        else if ((q.age += dt) > q.hold) q.out += dt / PARAMS.fade;
      }
      plans = plans.filter((q) => q.out < 1);
      const want = Math.max(PARAMS.plans[0], Math.min(PARAMS.plans[1], Math.round((W * H) / PARAMS.area)));
      // One begins at a time, so there is always a hand at work somewhere.
      if (plans.length < want && !plans.some((q) => q.drawn < q.total * 0.55)) {
        const q = makePlan();
        if (q) plans.push(q);
      }
    };

    const stroke = (s, reach) => {
      const k = Math.min(1, reach / s.len), e = 1 - (1 - k) ** 2;
      ctx.beginPath();
      if (s.kind === 'door') {
        const n = 8;
        for (let i = 0; i <= n; i++) {
          const a = s.from + (s.to - s.from) * e * (i / n);
          place(s.cx + Math.cos(a) * s.r, s.cy + Math.sin(a) * s.r, p, 0);
          if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
        }
      } else trace(s.x1, s.y1, s.x1 + (s.x2 - s.x1) * e, s.y1 + (s.y2 - s.y1) * e);
      ctx.stroke();
      if (s.kind === 'size' && k === 1) {
        // Drafting ticks at both ends of a dimension.
        for (const [x, y] of [[s.x1, s.y1], [s.x2, s.y2]]) {
          place(x, y, p, 0);
          ctx.beginPath(); ctx.moveTo(p[0] - 5, p[1] + 5); ctx.lineTo(p[0] + 5, p[1] - 5); ctx.stroke();
        }
      }
      return k < 1;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      // The grid is moved once, then read for both directions.
      const n = cols + 1;
      for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) place((c - 1) * C, (r - 1) * C, grid, (r * n + c) * 2);
      for (const main of [false, true]) {
        ctx.strokeStyle = main ? INK.main : INK.fine;
        ctx.lineWidth = main ? 1.4 : 1;
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) if ((r % 5 === 1) === main) for (let c = 0; c <= cols; c++) { const i = (r * n + c) * 2; if (c) ctx.lineTo(grid[i], grid[i + 1]); else ctx.moveTo(grid[i], grid[i + 1]); }
        for (let c = 0; c <= cols; c++) if ((c % 5 === 1) === main) for (let r = 0; r <= rows; r++) { const i = (r * n + c) * 2; if (r) ctx.lineTo(grid[i], grid[i + 1]); else ctx.moveTo(grid[i], grid[i + 1]); }
        ctx.stroke();
      }
      ctx.lineCap = 'round';
      for (const q of plans) {
        for (const s of q.strokes) {
          const reach = q.drawn - s.at;
          if (reach <= 0) break;
          ctx.strokeStyle = s.kind === 'size' ? INK.mark : INK.draw;
          ctx.lineWidth = s.kind === 'wall' ? 2.2 : 1.2;
          ctx.globalAlpha = (s.kind === 'wall' ? 0.5 : s.kind === 'size' ? 0.6 : 0.36) * (1 - q.out);
          if (stroke(s, reach) && !still) {
            // The point of the pencil.
            ctx.fillStyle = INK.mark; ctx.globalAlpha = 0.9;
            if (s.kind !== 'door') {
              const e = 1 - (1 - Math.min(1, reach / s.len)) ** 2;
              place(s.x1 + (s.x2 - s.x1) * e, s.y1 + (s.y2 - s.y1) * e, p, 0);
            }
            ctx.beginPath(); ctx.arc(p[0], p[1], 2.6, 0, TAU); ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      raf = 0;
      if (!last || now - last >= 1000 / PARAMS.fps - 2) {
        step(Math.min(0.05, last ? (now - last) / 1000 : 0.016));
        last = now;
        draw();
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && visible && !still) { last = 0; raf = requestAnimationFrame(frame); } };

    const start = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w; H = h;
      const dpr = Math.min(1.5, devicePixelRatio);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / C) + 2; rows = Math.ceil(H / C) + 2;
      grid = new Float32Array((cols + 1) * (rows + 1) * 2);
      rnd = seeded(PARAMS.seed); plans = []; time = 0;
      // Three long waves at unrelated angles, so the sway never visibly repeats.
      waves = [0, 1, 2].map((i) => {
        const a = rnd() * TAU, length = 340 + i * 210 + rnd() * 120, amount = (PARAMS.sway / 3) * (0.8 + rnd() * 0.5);
        return { kx: (Math.cos(a) * TAU) / length, ky: (Math.sin(a) * TAU) / length, ax: -Math.sin(a) * amount, ay: Math.cos(a) * amount, speed: 0.35 + rnd() * 0.35, phase: rnd() * TAU };
      });
      for (let i = 0; i < (still ? 170 : 60); i++) step(0.05);
      draw();
      wake();
    };

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.target = 1;
    };
    const leave = () => { pointer.target = 0; };
    const host = canvas.parentElement;
    const resize = new ResizeObserver(start);
    resize.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
    io.observe(canvas);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      resize.disconnect(); io.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <canvas ref={ref} className="draftfield" aria-hidden="true" />;
}
