import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Slider, Stat, WidgetFrame } from '../ui/Controls';
import { Tex } from '../mathematics/Tex';
import { blochVector, applyGate, normalizeState, probabilities, qubitState, type GateName, type StateVector } from '../../engine/mathematics/quantum';
import { cToString, cAbs2 } from '../../engine/mathematics/complex';
import { useTheme } from '../../hooks/useTheme';

const GATE_BUTTONS: { g: GateName; label: string; title: string }[] = [
  { g: 'H', label: 'H', title: 'Hadamard: superposition' },
  { g: 'X', label: 'X', title: 'Pauli-X: bit flip' },
  { g: 'Y', label: 'Y', title: 'Pauli-Y: bit + phase flip' },
  { g: 'Z', label: 'Z', title: 'Pauli-Z: phase flip' },
  { g: 'S', label: 'S', title: 'Phase gate (90°)' },
  { g: 'T', label: 'T', title: 'T gate (45°)' },
];

function clamp(v: number, lo: number, hi: number) { return Math.max(lo, Math.min(hi, v)); }

function makeLabelSprite(text: string, color: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 64);
  ctx.fillStyle = color;
  ctx.font = '600 30px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.42, 0.21, 1);
  return sprite;
}

export function BlochSphere3D({ title = 'The Bloch sphere and single-qubit gates', subtitle }: { title?: string; subtitle?: string }) {
  const { resolved } = useTheme();
  const initial = useMemo(() => qubitState(Math.PI / 3, Math.PI / 4), []);
  const [state, setState] = useState<StateVector>(initial);
  const bloch = blochVector(state);
  const theta = Math.acos(clamp(bloch.z, -1, 1));
  const phi = (Math.atan2(bloch.y, bloch.x) + 2 * Math.PI) % (2 * Math.PI);
  const probs = probabilities(state);

  const mountRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<THREE.ArrowHelper | null>(null);
  const tipRef = useRef<THREE.Mesh | null>(null);
  const [fallback, setFallback] = useState(false);

  const setFromThetaPhi = (nextTheta: number, nextPhi: number) => {
    setState(qubitState(clamp(nextTheta, 0, Math.PI), ((nextPhi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)));
  };

  const apply = (gate: GateName) => {
    setState((prev) => normalizeState(applyGate(prev, gate, 0)));
  };

  const reset = () => setState(initial);

  // Three.js scene
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }
    if (!renderer.getContext()) { setFallback(true); return; }
    setFallback(false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(2.4, 1.7, 2.9);
    camera.lookAt(0, 0, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.2;
    controls.maxDistance = 7;
    controls.autoRotate = false;
    controls.target.set(0, 0, 0);

    const css = getComputedStyle(document.documentElement);
    const inkColor = (css.getPropertyValue('--viz-ink') || '#27251f').trim();
    const accentColor = new THREE.Color((css.getPropertyValue('--viz-red') || '#c14a32').trim());
    const mutedColor = new THREE.Color((css.getPropertyValue('--viz-muted') || '#8a8478').trim());
    const gridColor = new THREE.Color((css.getPropertyValue('--viz-axis') || '#8a8478').trim());

    // Wireframe sphere via latitude & longitude lines
    const sphereMat = new THREE.LineBasicMaterial({ color: mutedColor, transparent: true, opacity: 0.35 });
    const sphere = new THREE.Group();
    for (let i = 1; i < 6; i += 1) {
      const lat = (i / 6) * Math.PI;
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j <= 48; j += 1) {
        const lon = (j / 48) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.sin(lat) * Math.cos(lon), Math.cos(lat), Math.sin(lat) * Math.sin(lon)));
      }
      sphere.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), sphereMat));
    }
    for (let k = 0; k < 6; k += 1) {
      const lon = (k / 6) * Math.PI * 2;
      const pts: THREE.Vector3[] = [];
      for (let j = 0; j <= 48; j += 1) {
        const t = (j / 48) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.sin(t) * Math.cos(lon), Math.cos(t), Math.sin(t) * Math.sin(lon)));
      }
      sphere.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), sphereMat));
    }
    scene.add(sphere);

    // Equator & axes
    const axisMat = new THREE.LineBasicMaterial({ color: gridColor, transparent: true, opacity: 0.6 });
    const equatorPts = Array.from({ length: 65 }, (_, i) => {
      const a = (i / 64) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    });
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(equatorPts), axisMat));
    const axes = [
      [new THREE.Vector3(-1.25, 0, 0), new THREE.Vector3(1.25, 0, 0)],
      [new THREE.Vector3(0, -1.25, 0), new THREE.Vector3(0, 1.25, 0)],
      [new THREE.Vector3(0, 0, -1.25), new THREE.Vector3(0, 0, 1.25)],
    ];
    axes.forEach(([p, q]) => scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, q]), axisMat)));

    // Labels: Three coords: X = bloch x, Y = bloch z, Z = bloch y
    const lab0 = makeLabelSprite('|0⟩', inkColor); lab0.position.set(0, 1.36, 0); scene.add(lab0);
    const lab1 = makeLabelSprite('|1⟩', inkColor); lab1.position.set(0, -1.36, 0); scene.add(lab1);
    const labX = makeLabelSprite('x', inkColor); labX.position.set(1.4, 0, 0); scene.add(labX);
    const labY = makeLabelSprite('y', inkColor); labY.position.set(0, 0, 1.4); scene.add(labY);
    const labZ = makeLabelSprite('z', '#e06a4f'); labZ.position.set(-0.18, 1.3, 0.0); scene.add(labZ);

    // State vector arrow (updated independently)
    const arrow = new THREE.ArrowHelper(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), 1, accentColor.getHex(), 0.17, 0.085);
    scene.add(arrow);
    arrowRef.current = arrow;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: accentColor }));
    scene.add(tip);
    tipRef.current = tip;

    const resize = () => {
      const w = mount.clientWidth || 360;
      const h = mount.clientHeight || 360;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    let raf = 0;
    const animate = () => {
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        const anyObj = obj as THREE.Mesh;
        if (anyObj.geometry) anyObj.geometry.dispose();
        const mat = (anyObj as unknown as { material?: THREE.Material | THREE.Material[] }).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose()); else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
      arrowRef.current = null; tipRef.current = null;
    };
  }, [resolved]);

  // Update arrow for current Bloch vector
  useEffect(() => {
    const arrow = arrowRef.current;
    if (!arrow) return;
    const dir = new THREE.Vector3(bloch.x, bloch.z, bloch.y);
    if (dir.length() < 1e-9) {
      arrow.visible = false;
      if (tipRef.current) tipRef.current.visible = false;
      return;
    }
    dir.normalize();
    arrow.visible = true;
    arrow.setDirection(dir);
    arrow.setLength(1.0, 0.16, 0.08);
    if (tipRef.current) {
      tipRef.current.visible = true;
      tipRef.current.position.copy(dir.multiplyScalar(1.0));
    }
  }, [bloch.x, bloch.y, bloch.z, fallback]);

  const ket = `${cToString(state[0], 3)}|0⟩ + ${cToString(state[1], 3)}|1⟩`;

  return (
    <WidgetFrame kicker="Interactive lab · quantum information" title={title} subtitle={subtitle ?? 'Drag to orbit the sphere. Apply gates to rotate the state vector; |0⟩ is north and |1⟩ is south. Global phase is invisible on the sphere.'} onReset={reset}>
      <div className="bloch-wrap">
        <div className="bloch-stage">
          <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />
          {fallback ? (
            <div className="bloch-fallback">
              <div>
                <strong>3D view unavailable in this browser context</strong>
                <div style={{ marginTop: 8 }}>The state readouts and gate controls remain fully functional. Bloch vector: ({bloch.x.toFixed(2)}, {bloch.y.toFixed(2)}, {bloch.z.toFixed(2)}).</div>
              </div>
            </div>
          ) : null}
          <div className="bloch-hint">drag to orbit · scroll to zoom</div>
        </div>
        <div className="controls">
          <Slider label="Polar angle θ" value={theta} min={0} max={Math.PI} step={0.01} format={(v) => `${v.toFixed(2)} rad`} onChange={(v) => setFromThetaPhi(v, phi)} accent="blue" />
          <Slider label="Azimuth φ" value={phi} min={0} max={2 * Math.PI} step={0.01} format={(v) => `${v.toFixed(2)} rad`} onChange={(v) => setFromThetaPhi(theta, v)} accent="blue" />
          <div className="controls-section">
            <div className="eyebrow">Apply a gate</div>
            <div className="preset-row">
              {GATE_BUTTONS.map((b) => (
                <button key={b.g} type="button" className="preset-btn" title={b.title} onClick={() => apply(b.g)} style={{ minWidth: 34, height: 30, fontSize: 13 }}>{b.label}</button>
              ))}
            </div>
          </div>
          <div className="formula-line">
            <Tex display>{'|\\psi\\rangle = \\cos\\tfrac{\\theta}{2}|0\\rangle + e^{i\\phi}\\sin\\tfrac{\\theta}{2}|1\\rangle'}</Tex>
          </div>
          <div className="stat-grid">
            <Stat label="P(0)" value={`${(probs[0] * 100).toFixed(1)}%`} tone="accent" />
            <Stat label="P(1)" value={`${(probs[1] * 100).toFixed(1)}%`} />
            <Stat label="Bloch r = (x, y, z)" value={`(${bloch.x.toFixed(2)}, ${bloch.y.toFixed(2)}, ${bloch.z.toFixed(2)})`} small wide />
            <Stat label="State vector" value={<span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{ket}</span>} small wide />
          </div>
          <div className="note-line">
            Try <strong>H</strong> to move from |0⟩ to |+⟩ on the +x axis, then <strong>S</strong> to rotate to |+i⟩ on +y, then <strong>H</strong> again — a sequence that reveals phase as a measurable difference. |α|² + |β|² = {cAbs2(state[0]).toFixed(3)} + {cAbs2(state[1]).toFixed(3)} = 1.
          </div>
        </div>
      </div>
    </WidgetFrame>
  );
}
