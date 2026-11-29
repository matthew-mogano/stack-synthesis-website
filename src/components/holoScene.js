import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const COLOURS = ['#ffbb14', '#e6f6ff', '#4fb9e8'];
const SIZE = 1.25, RADIUS = 0.34, THICK = 0.36, GAP = 0.98;

function outline(y) {
  const pts = [];
  const c = SIZE - RADIUS;
  [[c, c, 0], [-c, c, 1], [-c, -c, 2], [c, -c, 3]].forEach(([x, z, q]) => {
    for (let i = 0; i <= 12; i++) {
      const a = (q + i / 12) * (Math.PI / 2);
      pts.push(x + Math.cos(a) * RADIUS, y, z + Math.sin(a) * RADIUS);
    }
  });
  pts.push(pts[0], pts[1], pts[2]);
  return pts;
}

function slabGeometry() {
  const p = outline(0), shape = new THREE.Shape();
  for (let i = 0; i < p.length - 3; i += 3) shape[i ? 'lineTo' : 'moveTo'](p[i], p[i + 2]);
  const g = new THREE.ExtrudeGeometry(shape, { depth: THICK, bevelEnabled: false });
  g.rotateX(Math.PI / 2);
  g.translate(0, THICK / 2, 0);
  return g;
}

const vertexShader = `varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ vec4 m = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-m.xyz); vP = position; gl_Position = projectionMatrix*m; }`;
const fragmentShader = `uniform vec3 uColor; uniform float uTime; uniform float uPower; varying vec3 vN; varying vec3 vV; varying vec3 vP;
void main(){ float f = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.6);
 float scan = .5 + .5*sin((vP.x + vP.z)*34. - uTime*2.2);
 float sweep = smoothstep(.9, 1., sin((vP.x - vP.z)*1.1 - uTime*1.1));
 vec3 c = mix(uColor, uColor.brg, f*.22);
 gl_FragColor = vec4(c, (.014 + f*.05 + scan*.012 + sweep*.04) * min(uPower, 1.3)); }`;

export function createHoloScene(canvas, { onPick, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  let ratio = Math.min(1.5, devicePixelRatio);
  renderer.setPixelRatio(ratio);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  // Opaque black with bloom; the canvas is screen-blended in CSS, so black lets the page through.
  const target = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  const bloom = new UnrealBloomPass(new THREE.Vector2(2, 2), 0.42, 0.3, 0.32);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const root = new THREE.Group();
  scene.add(root);

  const slab = slabGeometry();
  const loops = [outline(THICK / 2), outline(-THICK / 2)];
  const length = 8 * (SIZE - RADIUS) + 2 * Math.PI * RADIUS;
  const loopGeometry = loops.map((p) => new LineGeometry().setPositions(p));
  const mid = (SIZE - RADIUS) + RADIUS * Math.SQRT1_2;
  const posts = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([x, z]) =>
    new LineGeometry().setPositions([x * mid, THICK / 2, z * mid, x * mid, -THICK / 2, z * mid]));
  const disposables = [slab, ...loopGeometry, ...posts];

  const layers = COLOURS.map((hex, i) => {
    const group = new THREE.Group();
    const color = new THREE.Color(hex);
    const face = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: color }, uTime: { value: 0 }, uPower: { value: 1 } },
    });
    const mesh = new THREE.Mesh(slab, face);
    mesh.userData.index = i;
    group.add(mesh);
    const line = (width, strength, extra) => {
      // Opaque, so overlapping segment caps cannot stack into beads.
      const m = new LineMaterial({ color: hex, linewidth: width, depthWrite: false, ...extra });
      m.userData = { base: m.color.clone(), strength };
      disposables.push(m);
      return m;
    };
    // The glow comes from the bloom pass; these are the bare tubes.
    const tubes = [line(2.2, 0.8)];
    const tracer = line(3.6, 1.15, { color: i === 1 ? '#ffffff' : color.clone().lerp(new THREE.Color('#ffffff'), 0.65), dashed: true, dashSize: length * 0.14, gapSize: length * 0.86 });
    const add = (geometry, material) => {
      const l = new Line2(geometry, material);
      l.computeLineDistances();
      group.add(l);
    };
    tubes.forEach((m) => [...loopGeometry, ...posts].forEach((g) => add(g, m)));
    loopGeometry.forEach((g) => add(g, tracer));
    disposables.push(face);
    root.add(group);
    return { group, mesh, face, lines: [...tubes, tracer], dashed: [tracer], power: 1, y: (1 - i) * GAP };
  });

  let selected = null, hovered = null, paused = reduced, visible = true, raf = 0, last = 0, time = 0;
  let spin = 0.78, tilt = 0, velocity = 0, drag = null;

  const layout = (k) => layers.forEach((l, i) => {
    let y = (1 - i) * GAP;
    if (selected !== null) y += i < selected ? 0.2 : i > selected ? -0.2 : 0;
    const power = selected === null ? (hovered === i ? 1.35 : 1) : i === selected ? 1.5 : 0.22;
    l.y += (y - l.y) * k;
    l.power += (power - l.power) * k;
    l.group.position.y = l.y + Math.sin(time * 0.9 + i * 0.9) * 0.05;
    l.face.uniforms.uTime.value = time;
    l.face.uniforms.uPower.value = l.power;
    l.lines.forEach((m) => { m.color.copy(m.userData.base).multiplyScalar(m.userData.strength * l.power); });
    l.dashed.forEach((m) => { m.dashOffset = -time * 1.5 - i * 2.4; });
  });
  const render = () => {
    root.rotation.set(tilt + Math.sin(time * 0.5) * 0.06, spin, Math.sin(time * 0.37) * 0.05);
    composer.render();
  };
  // If the device cannot keep up, lower the canvas resolution a step at a time until it can.
  let slow = 0, count = 0;
  const adapt = (gap) => {
    if (gap > 0.25) return;
    slow += gap;
    count += 1;
    if (count < 40) return;
    if (slow / count > 0.021 && ratio > 0.75) {
      ratio = Math.max(0.75, ratio - 0.25);
      renderer.setPixelRatio(ratio);
      composer.setPixelRatio(ratio);
    }
    slow = count = 0;
  };
  const frame = (now) => {
    raf = 0;
    if (last && !paused) adapt((now - last) / 1000);
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (!paused) {
      time += dt;
      if (!drag) { spin += dt * 0.28 + velocity; velocity *= 0.94; tilt += (0 - tilt) * 0.02; }
    }
    layout(paused ? 1 : 1 - Math.exp(-dt * 7));
    render();
    if (!paused && visible) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); } };

  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    camera.aspect = w / h;
    const d = 8.1 * Math.max(1, 1.02 / camera.aspect);
    camera.position.set(0, d * 0.52, d * 0.86);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    wake();
  });
  resize.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
  io.observe(canvas);

  const ray = new THREE.Raycaster();
  const hit = (e) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    return ray.intersectObjects(layers.map((l) => l.mesh))[0]?.object.userData.index ?? null;
  };
  const down = (e) => { drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false }; canvas.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (drag) {
      velocity = (e.clientX - drag.x) * 0.009;
      spin += velocity;
      tilt = Math.max(-0.5, Math.min(0.6, tilt + (e.clientY - drag.y) * 0.006));
      drag.x = e.clientX; drag.y = e.clientY;
      drag.moved ||= Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6;
    } else {
      hovered = hit(e);
      canvas.style.cursor = hovered === null ? 'grab' : 'pointer';
    }
    wake();
  };
  const up = (e) => { if (drag && !drag.moved) { const i = hit(e); if (i !== null) onPick(i); } drag = null; };
  const cancel = () => { drag = null; };
  const leave = () => { hovered = null; wake(); };
  const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: cancel, pointerleave: leave };
  Object.entries(events).forEach(([k, f]) => canvas.addEventListener(k, f));

  return {
    select(i) { selected = i; wake(); },
    pause(p) { paused = p; wake(); },
    destroy() {
      cancelAnimationFrame(raf);
      visible = false;
      resize.disconnect();
      io.disconnect();
      Object.entries(events).forEach(([k, f]) => canvas.removeEventListener(k, f));
      disposables.forEach((d) => d.dispose());
      bloom.dispose();
      composer.dispose();
      target.dispose();
      renderer.dispose();
    },
  };
}
