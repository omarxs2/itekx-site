// The two pieces of the logo in 3D. They follow the flat pieces on the page (left, right) every frame.
import { Scene, PerspectiveCamera, WebGLRenderer, Shape, ExtrudeGeometry, Mesh, MeshPhysicalMaterial, MeshBasicMaterial, BoxGeometry, PMREMGenerator, DirectionalLight, PointLight, NeutralToneMapping, Color, BackSide } from 'three';

const L = [[79, 92], [209, 92], [80, 225.3], [219, 405], [88, 405], [0, 295], [0, 169]];
const R = [[223.5, 0], [352.5, 0], [430, 115], [430, 278], [347.5, 405], [219, 405], [365, 200]];

const room = (gl) => {
  const s = new Scene();
  const box = (c, k, x, y, z, w, h, d) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m); };
  const walls = new Mesh(new BoxGeometry(30, 30, 30), new MeshBasicMaterial({ color: new Color('#2a0f38'), side: BackSide })); s.add(walls);
  box('#ffffff', 9, 0, 12, 4, 16, .4, 5);
  box('#ffffff', 5, -12, 3, 8, .4, 14, 2.4);
  box('#ffffff', 4, 12, 2, 9, .4, 16, 1.6);
  box('#ff3f86', 5, 10, -6, -6, 8, 8, .4);
  box('#8a3cc0', 5, -10, -4, -8, 9, 10, .4);
  box('#ffffff', 2.4, 0, -12, 9, 18, .4, 2);
  const p = new PMREMGenerator(gl), t = p.fromScene(s, 0.03).texture;
  p.dispose();
  return t;
};

export function start({ canvas, left, right, hero, calm, ready }) {
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  gl.toneMapping = NeutralToneMapping;
  gl.toneMappingExposure = 1.05;
  const scene = new Scene(), cam = new PerspectiveCamera(28, 1, 10, 9000);
  scene.environment = room(gl);
  const key = new DirectionalLight('#ffffff', 0.55); key.position.set(-400, 700, 900); scene.add(key);
  // Close lights give the flat faces a gradient; the first one follows the pointer.
  const lamp = new PointLight('#ffd3e2', 2.7, 0, 0), glow = new PointLight('#7d2bff', 5, 0, 0);
  scene.add(lamp, glow);
  const mat = new MeshPhysicalMaterial({ color: '#e71f61', roughness: 0.24, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.5 });
  const side = new MeshPhysicalMaterial({ color: '#8d0f3f', roughness: 0.3, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.15, envMapIntensity: 1.1 });
  const make = (pts, cx) => {
    const s = new Shape();
    pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x - cx, 202.5 - y));
    s.closePath();
    const g = new ExtrudeGeometry(s, { depth: 112, bevelEnabled: true, bevelThickness: 15, bevelSize: 12, bevelOffset: -12, bevelSegments: 8 });
    g.translate(0, 0, -56);
    const m = new Mesh(g, [mat, side]);
    scene.add(m);
    return { m, x: 0, y: 0, s: 1, vx: 0, r: 0, vr: 0, fresh: true };
  };
  const pieces = [[make(L, 109.5), left, 1], [make(R, 324.5), right, -1]];

  let W = 0, H = 0, on = true, last = 0, raf = 0, mx = 0, my = 0, tx = 0, ty = 0;
  const size = () => {
    const b = canvas.getBoundingClientRect();
    W = b.width; H = b.height;
    gl.setPixelRatio(Math.min(devicePixelRatio, 2));
    gl.setSize(W, H, false);
    cam.aspect = W / H;
    cam.position.z = H / 2 / Math.tan((cam.fov * Math.PI) / 360);
    cam.updateProjectionMatrix();
  };
  const frame = (now) => {
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now;
    const c = canvas.getBoundingClientRect();
    if (Math.abs(c.width - W) > 1 || Math.abs(c.height - H) > 1) size();
    mx += (tx - mx) * Math.min(1, dt * 5); my += (ty - my) * Math.min(1, dt * 5);
    const k = parseFloat(hero.style.getPropertyValue('--k')) || 0, t = now / 1000;
    for (const [p, el, sign] of pieces) {
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2 - c.left - W / 2, y = H / 2 - (r.top + r.height / 2 - c.top), s = r.height / 405;
      if (p.fresh || calm) { p.x = x; p.y = y; p.s = s; p.fresh = false; }
      const was = p.x;
      p.x += (x - p.x) * Math.min(1, dt * 16); p.y += (y - p.y) * Math.min(1, dt * 16); p.s += (s - p.s) * Math.min(1, dt * 12);
      // Moving sideways swings the piece; a spring brings it back.
      const push = calm ? 0 : Math.max(-1.1, Math.min(1.1, ((p.x - was) / dt) * 0.0011));
      p.vr += ((push - p.r) * 70 - p.vr * 9) * dt; p.r += p.vr * dt;
      const rest = 1 - k;
      p.m.position.set(p.x, p.y + (calm ? 0 : Math.sin(t * 1.1 + sign) * 5 * rest), 0);
      p.m.scale.setScalar(p.s);
      p.m.rotation.set(my * 0.16 + 0.04 * rest, sign * 0.46 * rest + p.r + mx * 0.32 + k * Math.sin(t * 0.8) * 0.12, 0);
    }
    const u = Math.min(W, H * 1.6);
    lamp.position.set(u * (-0.16 + mx * 0.4 + (calm ? 0 : Math.sin(t * 0.5) * 0.14)), H * (0.3 - my * 0.3), Math.max(H * 0.34, 430));
    glow.position.set(u * 0.34, -H * 0.5, H * 0.3);
    gl.render(scene, cam);
    raf = on && !calm ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf && on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  size(); frame(performance.now()); ready();
  new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); });
  if (calm) addEventListener('resize', () => requestAnimationFrame(frame));
  else addEventListener('pointermove', (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { on = false; document.documentElement.classList.remove('gl'); });
}
