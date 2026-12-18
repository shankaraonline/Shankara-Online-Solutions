import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createCircleSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

export default function HeroThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 200);
    camera.position.set(0, 7.5, 22);
    camera.lookAt(0, -1.5, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const sprite = createCircleSprite();

    // Rolling Dotted Particle Wave Grid (matching reference design)
    const cols = 85;
    const rows = 48;
    const spacingX = 0.72;
    const spacingZ = 0.72;
    const total = cols * rows;

    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    const colorPeak = new THREE.Color('#EDEAF3');
    const colorMid = new THREE.Color('#AC90C1');
    const colorDeep = new THREE.Color('#6D4A9E');

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * spacingX;
        const z = (iz - rows / 2) * spacingZ;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;

        // Subtle depth fade from front to back
        const depthT = iz / rows;
        const c = colorPeak.clone().lerp(depthT > 0.5 ? colorDeep : colorMid, depthT);
        colors[idx * 3] = c.r;
        colors[idx * 3 + 1] = c.g;
        colors[idx * 3 + 2] = c.b;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.PointsMaterial({
      map: sprite,
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    wavePoints.position.set(0, -5.2, 0);
    scene.add(wavePoints);

    // Subtle upper sky stars
    const starCount = 70;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 48;
      starPositions[i * 3 + 1] = 2 + Math.random() * 14;
      starPositions[i * 3 + 2] = -12 + (Math.random() - 0.5) * 14;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      map: sprite,
      color: '#CEBBD9',
      size: 0.14,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const updateWave = (time: number) => {
      const posAttr = waveGeo.attributes.position;
      const colAttr = waveGeo.attributes.color;
      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const y =
            Math.sin((ix + time * 2.4) * 0.22) * 1.1 +
            Math.sin((iz + time * 1.8) * 0.28) * 0.85 +
            Math.cos((ix - iz + time * 1.4) * 0.16) * 0.5;

          posAttr.setY(i, y);

          // Brighter dots on wave crests, softer indigo in troughs
          const crest = THREE.MathUtils.clamp((y + 3.0) / 6.0, 0, 1);
          const c = colorDeep.clone().lerp(colorPeak, crest);
          colAttr.setXYZ(i, c.r, c.g, c.b);
          i++;
        }
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
    };

    updateWave(0);

    // Subtle mouse parallax
    let targetCamX = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      targetCamX = nx * 1.2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    const startTime = performance.now();

    const animate = () => {
      const elapsed = (performance.now() - startTime) * 0.001;

      updateWave(elapsed);
      camera.position.x += (targetCamX - camera.position.x) * 0.03;
      camera.lookAt(0, -1.5, 0);

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      waveGeo.dispose();
      waveMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      sprite.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
