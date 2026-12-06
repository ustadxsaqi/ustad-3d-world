import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  applyStudioEnvironment,
  createParticleSpriteTexture,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../three/webglUtils';

interface HeroSceneCanvasProps {
  className?: string;
}

const _dummy = new THREE.Object3D();

export default function HeroSceneCanvas({ className = '' }: HeroSceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerCurrentRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isWebGLAvailable()) {
      setFallbackActive(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#06080f');
    scene.fog = new THREE.FogExp2('#06080f', 0.055);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const envTexture = applyStudioEnvironment(renderer, scene);

    // Three-point studio lighting + cyan/purple accent rim lights
    const hemiLight = new THREE.HemisphereLight('#67e8f9', '#1e1b4b', 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#f8fafc', 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight('#22d3ee', 14, 18, 1.6);
    cyanRim.position.set(-3.8, 2.2, 2.8);
    scene.add(cyanRim);

    const purpleRim = new THREE.PointLight('#a855f7', 16, 20, 1.6);
    purpleRim.position.set(4.2, -2.4, 2.4);
    scene.add(purpleRim);

    // Composite multi-part Hero Sculpture Group
    const sculptureGroup = new THREE.Group();
    const updateSculpturePlacement = (w: number) => {
      if (w >= 1024) {
        sculptureGroup.position.set(1.75, 0.05, 0);
        sculptureGroup.scale.setScalar(1);
      } else if (w >= 640) {
        sculptureGroup.position.set(0.65, 0.35, -0.4);
        sculptureGroup.scale.setScalar(0.84);
      } else {
        sculptureGroup.position.set(0, 0.55, -0.8);
        sculptureGroup.scale.setScalar(0.72);
      }
    };
    updateSculpturePlacement(width);
    scene.add(sculptureGroup);

    // Part 1: Sculpted Torus Knot Core (PBR Physical)
    const knotGeo = new THREE.TorusKnotGeometry(1.22, 0.33, 180, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: '#111827',
      metalness: 0.9,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.65,
      iridescenceIOR: 1.45,
      emissive: '#083344',
      emissiveIntensity: 0.55,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // Part 2: Glowing Cyan Wireframe Lattice over the Torus Knot
    const knotWireGeo = new THREE.TorusKnotGeometry(1.235, 0.34, 110, 14, 2, 3);
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: '#22d3ee',
      wireframe: true,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const knotWireMesh = new THREE.Mesh(knotWireGeo, knotWireMat);
    sculptureGroup.add(knotWireMesh);

    // Part 3: Inner Glowing Crystalline Icosahedron Core + Edge Cage
    const coreGeo = new THREE.IcosahedronGeometry(0.56, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#6d28d9',
      metalness: 0.45,
      roughness: 0.2,
      emissive: '#9333ea',
      emissiveIntensity: 1.35,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculptureGroup.add(coreMesh);

    const coreEdgesGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.68, 1));
    const coreEdgesMat = new THREE.LineBasicMaterial({
      color: '#67e8f9',
      transparent: true,
      opacity: 0.72,
    });
    const coreEdges = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
    sculptureGroup.add(coreEdges);

    // Part 4 & 5: Precision Orbital Gimbal Rings
    const ringGeoA = new THREE.TorusGeometry(2.15, 0.014, 12, 120);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: '#38bdf8',
      metalness: 0.8,
      roughness: 0.25,
      emissive: '#0284c7',
      emissiveIntensity: 0.8,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI / 3, Math.PI / 6, 0);
    sculptureGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(2.5, 0.011, 12, 120);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: '#c084fc',
      metalness: 0.8,
      roughness: 0.25,
      emissive: '#7e22ce',
      emissiveIntensity: 0.75,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-Math.PI / 3.2, Math.PI / 4, 0.3);
    sculptureGroup.add(ringB);

    // Part 6: Orbiting Instanced Satellites (32 precision octahedrons)
    const satCount = 32;
    const satGeo = new THREE.OctahedronGeometry(0.045, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: '#e0f2fe',
      metalness: 0.9,
      roughness: 0.15,
      emissive: '#22d3ee',
      emissiveIntensity: 0.9,
    });
    const satInstanced = new THREE.InstancedMesh(satGeo, satMat, satCount);
    satInstanced.frustumCulled = false;

    const satParams: Array<{ radius: number; speed: number; phase: number; tilt: number }> = [];
    for (let i = 0; i < satCount; i++) {
      satParams.push({
        radius: 2.0 + (i % 5) * 0.22,
        speed: 0.22 + (i % 7) * 0.055,
        phase: (i / satCount) * Math.PI * 2,
        tilt: ((i % 4) - 1.5) * 0.45,
      });
    }
    sculptureGroup.add(satInstanced);

    // Part 7: Glowing Particle Field (950 particles with cyan-purple gradient)
    const particleCount = 950;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorCyan = new THREE.Color('#22d3ee');
    const colorPurple = new THREE.Color('#a855f7');
    const colorWhite = new THREE.Color('#e2e8f0');
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 6.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 0.8;

      const mix = Math.random();
      if (mix < 0.45) {
        tempColor.copy(colorCyan).lerp(colorWhite, Math.random() * 0.35);
      } else {
        tempColor.copy(colorPurple).lerp(colorCyan, Math.random() * 0.3);
      }
      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleTexture = createParticleSpriteTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Mouse / pointer tracking
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerTargetRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTargetRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      updateSculpturePlacement(w);
    };
    window.addEventListener('resize', handleResize);

    // WebGL context loss / restore handlers
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    const handleContextRestored = () => {
      setFallbackActive(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function updateSatellites(elapsed: number) {
      for (let i = 0; i < satCount; i++) {
        const p = satParams[i];
        const angle = elapsed * p.speed + p.phase;
        const x = Math.cos(angle) * p.radius;
        const z = Math.sin(angle) * p.radius;
        const y = Math.sin(angle * 2 + p.phase) * 0.35 + Math.cos(angle) * p.tilt;
        _dummy.position.set(x, y, z);
        _dummy.rotation.set(elapsed + i, elapsed * 0.7, 0);
        _dummy.scale.setScalar(0.75 + 0.35 * Math.sin(elapsed * 2 + i));
        _dummy.updateMatrix();
        satInstanced.setMatrixAt(i, _dummy.matrix);
      }
      satInstanced.instanceMatrix.needsUpdate = true;
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function renderFrame() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth exponential damping for pointer reaction
      const px = THREE.MathUtils.damp(
        pointerCurrentRef.current.x,
        pointerTargetRef.current.x,
        4.5,
        delta,
      );
      const py = THREE.MathUtils.damp(
        pointerCurrentRef.current.y,
        pointerTargetRef.current.y,
        4.5,
        delta,
      );
      pointerCurrentRef.current.x = px;
      pointerCurrentRef.current.y = py;

      // Rotate sculpture parts + react to cursor
      knotMesh.rotation.y = elapsed * 0.24 + px * 0.65;
      knotMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.18 - py * 0.45;
      knotWireMesh.rotation.copy(knotMesh.rotation);

      coreMesh.rotation.y = -elapsed * 0.55 - px * 0.4;
      coreMesh.rotation.x = elapsed * 0.32 + py * 0.3;
      coreEdges.rotation.copy(coreMesh.rotation);
      const corePulse = 1 + Math.sin(elapsed * 2.1) * 0.04;
      coreMesh.scale.setScalar(corePulse);

      ringA.rotation.z = elapsed * 0.22;
      ringA.rotation.x = Math.PI / 3 + py * 0.22;
      ringB.rotation.z = -elapsed * 0.18;
      ringB.rotation.y = Math.PI / 4 + px * 0.25;

      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        px * 0.28,
        5,
        delta,
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        -py * 0.22,
        5,
        delta,
      );

      // Dynamic camera parallax
      camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.48, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 + py * 0.36, 3.5, delta);
      camera.lookAt(0, 0, 0);

      // Particle drift
      particleCloud.rotation.y = elapsed * 0.035 + px * 0.12;
      particleCloud.rotation.x = py * 0.08;

      updateSatellites(elapsed);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    }

    updateSatellites(0);
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      renderFrame();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposeObject3D(scene);
      particleTexture.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#06080f] ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_46%,rgba(34,211,238,0.22),transparent_42%),radial-gradient(circle_at_58%_58%,rgba(168,85,247,0.24),transparent_48%)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      aria-label="Interactive 3D kinetic torus knot and particle scene"
    />
  );
}
