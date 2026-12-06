import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  applyStudioEnvironment,
  createContactShadowTexture,
  createPedestalGridTexture,
  detectSoftwareWebGL,
  disposeObject3D,
  isWebGLAvailable,
} from '../three/webglUtils';

export type ShowcaseShape = 'sphere' | 'torusKnot' | 'cube' | 'pyramid';

interface ShowcaseSceneCanvasProps {
  shape: ShowcaseShape;
  colorHex: string;
  wireframeOverlay: boolean;
  autoRotate: boolean;
  resetSignal: number;
}

const _targetColor = new THREE.Color();
const _targetEmissive = new THREE.Color();

export default function ShowcaseSceneCanvas({
  shape,
  colorHex,
  wireframeOverlay,
  autoRotate,
  resetSignal,
}: ShowcaseSceneCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  // Mutable refs so React UI state updates never tear down the WebGL context
  const stateRef = useRef({
    shape,
    colorHex,
    wireframeOverlay,
    autoRotate,
  });
  stateRef.current = { shape, colorHex, wireframeOverlay, autoRotate };

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const shapeGroupsRef = useRef<Record<ShowcaseShape, THREE.Group> | null>(null);
  const materialsRef = useRef<{
    primary: THREE.MeshPhysicalMaterial;
    accent: THREE.MeshStandardMaterial;
    wire: THREE.MeshBasicMaterial;
    edges: THREE.LineBasicMaterial;
  } | null>(null);

  // Reset camera smoothly when resetSignal increments
  useEffect(() => {
    if (resetSignal === 0) return;
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 1.35, 5.2);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetSignal]);

  // Toggle visibility & wireframe when props update
  useEffect(() => {
    const groups = shapeGroupsRef.current;
    const mats = materialsRef.current;
    if (!groups || !mats) return;

    (Object.keys(groups) as ShowcaseShape[]).forEach((key) => {
      groups[key].visible = key === shape;
    });
    mats.wire.visible = wireframeOverlay;
    mats.edges.visible = wireframeOverlay;

    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [shape, wireframeOverlay, autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !isWebGLAvailable()) {
      setFallbackActive(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080b16');
    scene.fog = new THREE.FogExp2('#080b16', 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 1.35, 5.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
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

    // Controls: drag to orbit without hijacking page scroll wheel
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.68;
    controls.autoRotate = stateRef.current.autoRotate && !prefersReducedMotion;
    controls.autoRotateSpeed = 1.6;
    controlsRef.current = controls;

    // 3-point studio lighting
    const hemi = new THREE.HemisphereLight('#bae6fd', '#0f172a', 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(4.5, 6.5, 4.5);
    scene.add(keyLight);

    const rimLightA = new THREE.PointLight('#22d3ee', 10, 16, 1.5);
    rimLightA.position.set(-4, 2, -2);
    scene.add(rimLightA);

    const rimLightB = new THREE.PointLight('#a855f7', 10, 16, 1.5);
    rimLightB.position.set(4, -1.5, -2.5);
    scene.add(rimLightB);

    // Shared reactive PBR materials
    const initialColor = new THREE.Color(stateRef.current.colorHex);
    const primaryMat = new THREE.MeshPhysicalMaterial({
      color: initialColor,
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.35,
      emissive: initialColor.clone().multiplyScalar(0.18),
      emissiveIntensity: 0.85,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.92,
      roughness: 0.18,
      emissive: initialColor.clone().multiplyScalar(0.35),
      emissiveIntensity: 0.7,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: initialColor,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      visible: stateRef.current.wireframeOverlay,
    });

    const edgesMat = new THREE.LineBasicMaterial({
      color: initialColor,
      transparent: true,
      opacity: 0.8,
      visible: stateRef.current.wireframeOverlay,
    });

    materialsRef.current = {
      primary: primaryMat,
      accent: accentMat,
      wire: wireMat,
      edges: edgesMat,
    };

    const specimenRoot = new THREE.Group();
    scene.add(specimenRoot);

    // 1. SPHERE composite group (geodesic shell + gimbal rings + core + vertex nodes)
    const sphereGroup = new THREE.Group();
    const sphereCoreGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const sphereCore = new THREE.Mesh(sphereCoreGeo, primaryMat);
    const sphereWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 2), wireMat);
    const sphereInner = new THREE.Mesh(new THREE.SphereGeometry(0.65, 24, 24), accentMat);
    const sphereRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.024, 14, 96), accentMat);
    sphereRing1.rotation.x = Math.PI / 2.4;
    const sphereRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.015, 14, 96), accentMat);
    sphereRing2.rotation.set(Math.PI / 5, Math.PI / 3, 0);
    sphereGroup.add(sphereCore, sphereWire, sphereInner, sphereRing1, sphereRing2);
    specimenRoot.add(sphereGroup);

    // 2. TORUS KNOT composite group (sculpted knot + wireframe cage + calibration ring)
    const torusKnotGroup = new THREE.Group();
    const tkGeo = new THREE.TorusKnotGeometry(0.95, 0.29, 160, 26, 2, 3);
    const tkMesh = new THREE.Mesh(tkGeo, primaryMat);
    const tkWire = new THREE.Mesh(new THREE.TorusKnotGeometry(0.965, 0.3, 96, 14, 2, 3), wireMat);
    const tkCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), accentMat);
    const tkRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.018, 12, 96), accentMat);
    tkRing.rotation.x = Math.PI / 2;
    torusKnotGroup.add(tkMesh, tkWire, tkCore, tkRing);
    specimenRoot.add(torusKnotGroup);

    // 3. CUBE composite group (nested beveled core + structural edges + corner brackets)
    const cubeGroup = new THREE.Group();
    const cubeGeo = new THREE.BoxGeometry(1.48, 1.48, 1.48, 2, 2, 2);
    const cubeCore = new THREE.Mesh(cubeGeo, primaryMat);
    const cubeEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.78, 1.78, 1.78)),
      edgesMat,
    );
    const cubeInnerOcta = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), accentMat);
    const bracketGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    const brackets = new THREE.InstancedMesh(bracketGeo, accentMat, 8);
    const bDummy = new THREE.Object3D();
    let idx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          bDummy.position.set(sx * 0.89, sy * 0.89, sz * 0.89);
          bDummy.updateMatrix();
          brackets.setMatrixAt(idx++, bDummy.matrix);
        }
      }
    }
    brackets.instanceMatrix.needsUpdate = true;
    cubeGroup.add(cubeCore, cubeEdges, cubeInnerOcta, brackets);
    specimenRoot.add(cubeGroup);

    // 4. PYRAMID composite group (stepped monolith + wireframe edge shell + levitating apex crystal)
    const pyramidGroup = new THREE.Group();
    const pyrGeo = new THREE.ConeGeometry(1.32, 1.85, 4, 1);
    const pyrMesh = new THREE.Mesh(pyrGeo, primaryMat);
    pyrMesh.position.y = 0.05;
    pyrMesh.rotation.y = Math.PI / 4;
    const pyrEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.ConeGeometry(1.42, 1.98, 4, 1)),
      edgesMat,
    );
    pyrEdges.position.y = 0.05;
    pyrEdges.rotation.y = Math.PI / 4;
    const pyrBase = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 2.05), accentMat);
    pyrBase.position.y = -0.95;
    const pyrApex = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), accentMat);
    pyrApex.position.y = 1.25;
    pyramidGroup.add(pyrMesh, pyrEdges, pyrBase, pyrApex);
    specimenRoot.add(pyramidGroup);

    const shapeGroups: Record<ShowcaseShape, THREE.Group> = {
      sphere: sphereGroup,
      torusKnot: torusKnotGroup,
      cube: cubeGroup,
      pyramid: pyramidGroup,
    };
    shapeGroupsRef.current = shapeGroups;

    (Object.keys(shapeGroups) as ShowcaseShape[]).forEach((key) => {
      shapeGroups[key].visible = key === stateRef.current.shape;
    });

    // Grounded Contact Shadow + Concentric Pedestal Grid
    const shadowTexture = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.68;
    scene.add(shadowPlane);

    const gridTexture = createPedestalGridTexture(renderer);
    const gridPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.8, 4.8),
      new THREE.MeshBasicMaterial({
        map: gridTexture,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );
    gridPlane.rotation.x = -Math.PI / 2;
    gridPlane.position.y = -1.66;
    scene.add(gridPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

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

      // Smoothly interpolate PBR color & emissive toward selected swatch
      _targetColor.set(stateRef.current.colorHex);
      _targetEmissive.copy(_targetColor).multiplyScalar(0.22);
      const lerpAlpha = 1 - Math.exp(-8 * delta);

      primaryMat.color.lerp(_targetColor, lerpAlpha);
      primaryMat.emissive.lerp(_targetEmissive, lerpAlpha);
      wireMat.color.lerp(_targetColor, lerpAlpha);
      edgesMat.color.lerp(_targetColor, lerpAlpha);
      accentMat.emissive.lerp(_targetEmissive, lerpAlpha);
      rimLightA.color.lerp(_targetColor, lerpAlpha * 0.6);

      // Subtle levitation & inner core motion
      if (!prefersReducedMotion) {
        specimenRoot.position.y = Math.sin(elapsed * 1.4) * 0.09;
        sphereRing1.rotation.z = elapsed * 0.45;
        sphereRing2.rotation.z = -elapsed * 0.35;
        tkCore.rotation.y = elapsed * 0.8;
        cubeInnerOcta.rotation.y = -elapsed * 0.65;
        cubeInnerOcta.rotation.x = elapsed * 0.4;
        pyrApex.position.y = 1.25 + Math.sin(elapsed * 2.2) * 0.07;
        pyrApex.rotation.y = elapsed * 0.9;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      disposeObject3D(scene);
      shadowTexture.dispose();
      gridTexture.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#080b16] text-slate-300 text-sm">
        Interactive 3D viewport is paused because WebGL is unavailable on this device.
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D geometry playground"
    />
  );
}
