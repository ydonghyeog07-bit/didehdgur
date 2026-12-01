import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  RotateCw,
  Pause,
  Play,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Sun,
  Camera,
  Box,
  Snowflake,
} from 'lucide-react';
import { AtmosphericTheme } from '../types';

type CameraPresetId = 'front' | 'upper' | 'side' | 'back';
type StudioLightingMode = 'weather' | 'daylight' | 'golden';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  offset: [number, number, number];
  targetYFactor: number;
}

const CAMERA_PRESETS: CameraPreset[] = [
  { id: 'front', label: '전신 정면', offset: [0.32, 0.36, 2.55], targetYFactor: 0.5 },
  { id: 'upper', label: '상체·소재 핏', offset: [0.18, 0.42, 1.42], targetYFactor: 0.68 },
  { id: 'side', label: '측면 실루엣', offset: [2.45, 0.34, 0.3], targetYFactor: 0.5 },
  { id: 'back', label: '뒷모습 디테일', offset: [-0.32, 0.36, -2.5], targetYFactor: 0.5 },
];

const DEFAULT_MODEL_URL = `${import.meta.env.BASE_URL}models/autumn-look.glb`;

// Module-scope reusable math helpers (zero GC inside animation loop)
const _desiredCamPos = new THREE.Vector3(0.35, 1.32, 2.75);
const _desiredTarget = new THREE.Vector3(0, 0.94, 0);
const _bgColor = new THREE.Color('#2A1C14');
const _keyColor = new THREE.Color('#FFF2DF');
const _hemiSkyColor = new THREE.Color('#DCE8F7');

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(10, 8, 6, 0.58)');
    grad.addColorStop(0.55, 'rgba(10, 8, 6, 0.22)');
    grad.addColorStop(1, 'rgba(10, 8, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createSnowParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, size * 0.45);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.45, 'rgba(186, 230, 253, 0.45)');
    grad.addColorStop(1, 'rgba(186, 230, 253, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Draw crisp 6-branch snow crystal arms over soft glow
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI / 3) * i;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + dx * 21, cy + dy * 21);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createPedestalStage(): {
  group: THREE.Group;
  ringMaterial: THREE.MeshStandardMaterial;
  dispose: () => void;
} {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  // 1. Primary studio plinth base
  const plinthGeo = new THREE.CylinderGeometry(0.96, 1.04, 0.09, 64);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x26211d,
    roughness: 0.72,
    metalness: 0.12,
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = -0.045;
  plinth.receiveShadow = true;
  group.add(plinth);
  geometries.push(plinthGeo);
  materials.push(plinthMat);

  // 2. Top brushed slate stage deck (offset >= 0.002 to avoid Z-fighting)
  const deckGeo = new THREE.CylinderGeometry(0.88, 0.9, 0.016, 64);
  const deckMat = new THREE.MeshStandardMaterial({
    color: 0x352e28,
    roughness: 0.42,
    metalness: 0.25,
  });
  const deck = new THREE.Mesh(deckGeo, deckMat);
  deck.position.y = 0.008;
  deck.receiveShadow = true;
  group.add(deck);
  geometries.push(deckGeo);
  materials.push(deckMat);

  // 3. Brushed warm brass accent bevel ring
  const ringGeo = new THREE.TorusGeometry(0.92, 0.011, 16, 72);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xd4a373,
    roughness: 0.22,
    metalness: 0.88,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.006;
  group.add(ring);
  geometries.push(ringGeo);
  materials.push(ringMat);

  // 4. Soft grounded contact shadow plane beneath model feet
  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.PlaneGeometry(1.5, 1.5);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.7,
  });
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.018;
  shadowPlane.renderOrder = 2;
  group.add(shadowPlane);
  geometries.push(shadowGeo);
  materials.push(shadowMat);
  textures.push(shadowTex);

  return {
    group,
    ringMaterial: ringMat,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}

function getStudioBackdropHex(theme?: AtmosphericTheme, mode: StudioLightingMode = 'weather'): string {
  if (mode === 'daylight') return '#22262E';
  if (mode === 'golden') return '#2F1D14';
  if (!theme) return '#271B15';
  if (theme.season === 'winter' || theme.weatherEffect === 'snow') {
    return theme.isDaytime ? '#243E63' : '#0B172E';
  }
  if (theme.season === 'summer') return theme.isDaytime ? '#163D45' : '#0B2129';
  if (theme.season === 'spring') return theme.isDaytime ? '#253328' : '#161F19';
  if (theme.season === 'autumn') return theme.isDaytime ? '#32241B' : '#1E1612';
  return theme.isDaytime ? '#2E2119' : '#1B1418';
}

const STUDIO_PREVIEW_IMAGE = `${import.meta.env.BASE_URL}images/studio_3d_preview.jpg`;
THREE.Cache.enabled = true;

interface Outfit3DShowcaseProps {
  locationName: string;
  theme?: AtmosphericTheme;
}

export const Outfit3DShowcase: React.FC<Outfit3DShowcaseProps> = ({ locationName, theme }) => {
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const [isViewerActive, setIsViewerActive] = useState<boolean>(false);
  const [previewImgFailed, setPreviewImgFailed] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState<boolean>(false);

  const [activePreset, setActivePreset] = useState<CameraPresetId>('front');
  const [lightingMode, setLightingMode] = useState<StudioLightingMode>('weather');
  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isDockOpen, setIsDockOpen] = useState<boolean>(true);
  const [modelMeta, setModelMeta] = useState<{ meshCount: number; label: string }>({
    meshCount: 0,
    label: '가을 코디 3D 모델 (온디맨드 로드)',
  });

  // Mutable refs so React UI updates never tear down the WebGL scene
  const autoRotateRef = useRef<boolean>(autoRotate);
  const transitionActiveRef = useRef<boolean>(false);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const modelMetricsRef = useRef<{ minY: number; height: number }>({ minY: 0.016, height: 1.4 });
  const isWinterThemeRef = useRef<boolean>(theme?.weatherEffect === 'snow');
  const sceneRefs = useRef<{
    scene?: THREE.Scene;
    keyLight?: THREE.DirectionalLight;
    hemiLight?: THREE.HemisphereLight;
    rimLight?: THREE.DirectionalLight;
    ringMaterial?: THREE.MeshStandardMaterial;
    snowPoints?: THREE.Points;
    controls?: OrbitControls;
    isSoftwareGl?: boolean;
  }>({});

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (sceneRefs.current.controls && !sceneRefs.current.isSoftwareGl) {
      sceneRefs.current.controls.autoRotate = autoRotate;
    }
    requestRenderRef.current?.();
  }, [autoRotate]);

  // Synchronize studio backdrop, fog, snow particles, and light temperature with weather/season theme or mode
  useEffect(() => {
    const isSnow = theme?.weatherEffect === 'snow';
    isWinterThemeRef.current = isSnow;

    const { scene, keyLight, hemiLight, rimLight, ringMaterial, snowPoints } = sceneRefs.current;
    if (!scene || !keyLight || !hemiLight || !rimLight) return;

    const hex = getStudioBackdropHex(theme, lightingMode);
    _bgColor.set(hex);
    scene.background = _bgColor.clone();
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(_bgColor);
    }

    if (snowPoints) {
      snowPoints.visible = isSnow;
    }
    if (ringMaterial) {
      ringMaterial.color.setHex(isSnow ? 0xbfd8f2 : 0xd4a373);
    }

    if (lightingMode === 'daylight') {
      _keyColor.set('#FFFDF9');
      _hemiSkyColor.set('#E2EEFF');
      keyLight.intensity = 2.0;
      hemiLight.intensity = 0.85;
      rimLight.color.set('#CFE2FF');
      rimLight.intensity = 1.25;
    } else if (lightingMode === 'golden') {
      _keyColor.set('#FFD8A8');
      _hemiSkyColor.set('#FDE6C4');
      keyLight.intensity = 2.15;
      hemiLight.intensity = 0.72;
      rimLight.color.set('#FFB77A');
      rimLight.intensity = 1.45;
    } else {
      const isWinter = theme?.season === 'winter' || isSnow;
      const isDay = theme?.isDaytime ?? true;
      if (isWinter && isDay) {
        _keyColor.set('#FFF8EC');
        _hemiSkyColor.set('#DCEEFF');
        keyLight.intensity = 2.3;
        hemiLight.intensity = 1.05;
        rimLight.color.set('#93C5FD');
        rimLight.intensity = 1.45;
      } else if (isWinter && !isDay) {
        _keyColor.set('#FFF1E0');
        _hemiSkyColor.set('#BAE6FD');
        keyLight.intensity = 1.95;
        hemiLight.intensity = 0.85;
        rimLight.color.set('#5EEAD4');
        rimLight.intensity = 1.65;
      } else {
        _keyColor.set(isDay ? '#FFEED9' : '#FFE0BE');
        _hemiSkyColor.set(theme?.accentSwatch.hex || '#DCE8F7');
        keyLight.intensity = isDay ? 2.15 : 1.85;
        hemiLight.intensity = isDay ? 0.85 : 0.72;
        rimLight.color.set(theme?.accentSwatch.hex || '#F4C9A4');
        rimLight.intensity = isDay ? 1.35 : 1.5;
      }
    }

    keyLight.color.copy(_keyColor);
    hemiLight.color.copy(_hemiSkyColor);
    requestRenderRef.current?.();
  }, [theme, lightingMode]);

  const applyCameraPreset = (presetId: CameraPresetId) => {
    const preset = CAMERA_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(presetId);
    const { minY, height } = modelMetricsRef.current;
    const targetY = minY + height * preset.targetYFactor;
    _desiredTarget.set(0, targetY, 0);
    _desiredCamPos.set(preset.offset[0], targetY + preset.offset[1], preset.offset[2]);
    transitionActiveRef.current = true;
    requestRenderRef.current?.();
  };

  useEffect(() => {
    if (!isViewerActive) return;
    const mount = canvasMountRef.current;
    if (!mount) return;
    setLoadError(null);
    setContextLost(false);
    setIsLoaded(false);
    setLoadProgress(0);

    // 1. Probe software WebGL via renderer string (never user-agent)
    const isSoftwareGl = (() => {
      const probeCanvas = document.createElement('canvas');
      const gl = probeCanvas.getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoadError('이 브라우저 환경에서 WebGL 3D 가속을 시작할 수 없습니다.');
      return;
    }

    const initialWidth = mount.clientWidth || 800;
    const initialHeight = mount.clientHeight || 520;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
      requestRenderRef.current?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // 2. Scene, Camera & Exponential Horizon Fog
    const scene = new THREE.Scene();
    const initialBg = getStudioBackdropHex(theme, lightingMode);
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.055);

    const camera = new THREE.PerspectiveCamera(38, initialWidth / initialHeight, 0.1, 40);
    camera.position.copy(_desiredCamPos);

    // 3. Mandatory Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 4. Balanced 3-Point Studio Lighting + Softbox
    const hemiLight = new THREE.HemisphereLight(0xdce8f7, 0x3b2d23, 0.8);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe9d2, 2.0);
    keyLight.position.set(2.6, 4.2, 3.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.camera.left = -1.8;
    keyLight.shadow.camera.right = 1.8;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -1.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf3cba5, 1.35);
    rimLight.position.set(-2.5, 3.1, -2.8);
    scene.add(rimLight);

    let rectLight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectLight = new THREE.RectAreaLight(0xfff4e6, 2.4, 2.6, 3.2);
      rectLight.position.set(-2.4, 1.8, 1.8);
      rectLight.lookAt(0, 1.0, 0);
      scene.add(rectLight);
    }

    // 5. Grounded Turntable Pedestal + Seasonal Winter Snowfall Particle Field
    const pedestal = createPedestalStage();
    if (theme?.weatherEffect === 'snow') {
      pedestal.ringMaterial.color.setHex(0xbfd8f2);
    }
    scene.add(pedestal.group);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SNOW_COUNT = 100;
    const snowPositions = new Float32Array(SNOW_COUNT * 3);
    const snowSpeeds = new Float32Array(SNOW_COUNT);
    const snowDrifts = new Float32Array(SNOW_COUNT);
    for (let i = 0; i < SNOW_COUNT; i += 1) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 3.4;
      snowPositions[i * 3 + 1] = 0.08 + Math.random() * 2.75;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.4;
      snowSpeeds[i] = 0.22 + Math.random() * 0.26;
      snowDrifts[i] = Math.random() * Math.PI * 2;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowTex = createSnowParticleTexture();
    const snowMat = new THREE.PointsMaterial({
      map: snowTex,
      size: 0.055,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      color: 0xeef6ff,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    snowPoints.visible = theme?.weatherEffect === 'snow';
    scene.add(snowPoints);

    // 6. OrbitControls (smooth damping + clean stop on manual interaction)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(_desiredTarget);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 1.35;
    controls.maxDistance = 4.8;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.15;

    controls.addEventListener('start', () => {
      transitionActiveRef.current = false;
    });

    sceneRefs.current = {
      scene,
      keyLight,
      hemiLight,
      rimLight,
      ringMaterial: pedestal.ringMaterial,
      snowPoints,
      controls,
      isSoftwareGl,
    };

    // 7. Coalesced render-on-demand & GPU/Software-WebGL paced loop
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let loadedModelRoot: THREE.Object3D | null = null;
    let elapsedTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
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

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.1);
        elapsedTime += delta;

        if (snowPoints.visible && !prefersReducedMotion && !isSoftwareGl) {
          snowPoints.rotation.y += delta * 0.08;
          const posAttr = snowGeo.getAttribute('position') as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < SNOW_COUNT; i += 1) {
            const idx = i * 3;
            arr[idx + 1] -= snowSpeeds[i] * delta;
            arr[idx] += Math.sin(elapsedTime * 0.9 + snowDrifts[i]) * 0.0018;
            if (arr[idx + 1] < 0.05) {
              arr[idx + 1] = 2.82;
              arr[idx] = (Math.random() - 0.5) * 3.4;
              arr[idx + 2] = (Math.random() - 0.5) * 3.4;
            }
          }
          posAttr.needsUpdate = true;
        }

        if (transitionActiveRef.current) {
          const lambda = 7.5;
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            _desiredCamPos.x,
            lambda,
            delta
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            _desiredCamPos.y,
            lambda,
            delta
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            _desiredCamPos.z,
            lambda,
            delta
          );

          controls.target.x = THREE.MathUtils.damp(
            controls.target.x,
            _desiredTarget.x,
            lambda,
            delta
          );
          controls.target.y = THREE.MathUtils.damp(
            controls.target.y,
            _desiredTarget.y,
            lambda,
            delta
          );
          controls.target.z = THREE.MathUtils.damp(
            controls.target.z,
            _desiredTarget.z,
            lambda,
            delta
          );

          if (
            camera.position.distanceTo(_desiredCamPos) < 0.01 &&
            controls.target.distanceTo(_desiredTarget) < 0.01
          ) {
            camera.position.copy(_desiredCamPos);
            controls.target.copy(_desiredTarget);
            transitionActiveRef.current = false;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (
            renderDirty ||
            transitionActiveRef.current ||
            (!isSoftwareGl && (autoRotateRef.current || (isWinterThemeRef.current && !prefersReducedMotion)))
          ) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    // Pre-warm shaders once on real GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 8. Load the user's GLB outfit model
    const gltfLoader = new GLTFLoader();
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    gltfLoader.load(
      DEFAULT_MODEL_URL,
      (gltf) => {
        if (disposed) return;

        const model = gltf.scene;
        let meshCount = 0;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            meshCount += 1;
            mesh.castShadow = !isSoftwareGl;
            mesh.receiveShadow = !isSoftwareGl;

            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat) => {
              if (!mat) return;
              const stdMat = mat as THREE.MeshStandardMaterial;
              if ('envMapIntensity' in stdMat) {
                stdMat.envMapIntensity = 0.85;
              }
              if (stdMat.map) {
                stdMat.map.colorSpace = THREE.SRGBColorSpace;
                stdMat.map.anisotropy = maxAnisotropy;
                stdMat.map.needsUpdate = true;
              }
              if (stdMat.normalMap) {
                stdMat.normalMap.anisotropy = maxAnisotropy;
              }
              if (stdMat.roughnessMap) {
                stdMat.roughnessMap.anisotropy = maxAnisotropy;
              }
            });
          }
        });

        // Normalize model scale & seat flush on pedestal deck (y = 0.016)
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 1.85;
        const uniformScale = targetSize / maxDim;

        model.scale.setScalar(uniformScale);
        model.updateMatrixWorld(true);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);

        model.position.x -= scaledCenter.x;
        model.position.z -= scaledCenter.z;
        model.position.y += 0.016 - scaledBox.min.y;

        // Re-center camera & target dynamically around actual scaled model bounds
        const finalBox = new THREE.Box3().setFromObject(model);
        const finalHeight = Math.max(0.5, finalBox.max.y - finalBox.min.y);
        modelMetricsRef.current = { minY: finalBox.min.y, height: finalHeight };

        const frontPreset = CAMERA_PRESETS[0];
        const midY = finalBox.min.y + finalHeight * frontPreset.targetYFactor;
        _desiredTarget.set(0, midY, 0);
        _desiredCamPos.set(frontPreset.offset[0], midY + frontPreset.offset[1], frontPreset.offset[2]);
        camera.position.copy(_desiredCamPos);
        controls.target.copy(_desiredTarget);
        controls.update();

        loadedModelRoot = model;
        scene.add(model);

        setModelMeta({
          meshCount,
          label: '가을 코디 3D 모델 (GLB)',
        });
        setLoadProgress(100);
        setIsLoaded(true);
        requestRender();
      },
      (progressEvent) => {
        if (disposed) return;
        if (progressEvent.total > 0) {
          const pct = Math.min(99, Math.round((progressEvent.loaded / progressEvent.total) * 100));
          setLoadProgress(pct);
        }
      },
      (error) => {
        if (disposed) return;
        console.error('Failed to load GLB model:', error);
        setLoadError('3D 모델(GLB)을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.');
      }
    );

    // 9. Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          requestRender();
        }
      }
    });
    resizeObserver.observe(mount);

    requestRender();

    // 10. Full Resource Cleanup on Unmount
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', requestRender);
      controls.dispose();

      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      if (loadedModelRoot) {
        loadedModelRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry?.dispose();
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((m) => {
              if (!m) return;
              const std = m as THREE.MeshStandardMaterial;
              std.map?.dispose();
              std.normalMap?.dispose();
              std.roughnessMap?.dispose();
              std.metalnessMap?.dispose();
              std.aoMap?.dispose();
              std.emissiveMap?.dispose();
              m.dispose();
            });
          }
        });
      }

      snowGeo.dispose();
      snowMat.dispose();
      snowTex.dispose();
      pedestal.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isViewerActive]);

  const handleCloseViewer = () => {
    setIsViewerActive(false);
    setIsLoaded(false);
    setLoadProgress(0);
    sceneRefs.current = {};
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <span
            className="text-xs font-semibold tracking-wide"
            style={{ color: theme?.accentOnLight || '#78716C' }}
          >
            {locationName} 기온·계절 무드 연동 · 360° 인터랙티브 룩북
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight mt-1">
            3D 코디 스튜디오 (가을~초겨울 실루엣 미리보기)
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            마우스 드래그로 360° 회전하고 휠로 확대해 원단 질감과 레이어드 실루엣을 입체적으로 확인해 보세요.
          </p>
        </div>

        <div className="text-xs text-stone-500 flex items-center gap-2 shrink-0">
          <Box className="w-3.5 h-3.5" style={{ color: theme?.accentOnLight || '#78716C' }} />
          <span>{modelMeta.label}</span>
          {modelMeta.meshCount > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">PBR 메쉬 {modelMeta.meshCount}개</span>
            </>
          )}
        </div>
      </div>

      {/* 3D Viewport Container */}
      <div
        className="relative rounded-2xl border overflow-hidden shadow-sm h-[480px] sm:h-[560px]"
        style={{
          borderColor: theme?.borderTint || '#D2C2AE',
          backgroundColor: getStudioBackdropHex(theme, lightingMode),
        }}
      >
        {!isViewerActive ? (
          /* Lightweight On-Demand Preview Poster (0 bytes of 21MB GLB loaded on first visit) */
          <div className="relative w-full h-full flex flex-col justify-between">
            {!previewImgFailed ? (
              <img
                src={STUDIO_PREVIEW_IMAGE}
                alt="3D 코디 스튜디오 미리보기"
                onError={() => setPreviewImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 35%, rgba(255,255,255,0.12), ${getStudioBackdropHex(theme, lightingMode)} 72%)`,
                }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16, 18, 24, 0.52) 0%, rgba(16, 18, 24, 0.38) 42%, rgba(14, 16, 22, 0.9) 100%)',
              }}
            />

            {/* Top Studio Spec Row */}
            <div className="relative z-10 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-2">
              <div
                className="px-3 py-1.5 rounded-lg border border-white/15 text-xs font-semibold text-stone-100 flex items-center gap-2"
                style={{ backgroundColor: 'rgba(18, 16, 14, 0.72)' }}
              >
                <Box className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>경량 초기 로딩 · 약 21MB GLB 온디맨드 로드</span>
              </div>
              <span className="text-xs text-stone-200 font-medium">
                {theme
                  ? `${theme.seasonKorean} ${theme.isDaytime ? '낮' : '밤'} 조명 연동 지원`
                  : 'PBR 360° 회전 스튜디오'}
              </span>
            </div>

            {/* Center / Bottom Launch CTA */}
            <div className="relative z-10 p-5 sm:p-8 flex flex-col items-center text-center max-w-xl mx-auto my-auto">
              <div className="p-3.5 rounded-2xl border border-white/20 bg-white/10 text-amber-200 mb-3">
                <Box className="w-7 h-7" />
              </div>
              <h3 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight break-keep">
                360° 인터랙티브 3D 코디 스튜디오
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 mt-2 leading-relaxed break-keep">
                초기 페이지 로딩 속도를 가볍게 유지하기 위해 약 21MB 크기의 3D 의상 모델(.glb)은
                아래 버튼을 눌렀을 때만 불러옵니다.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setIsViewerActive(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-stone-950 bg-white hover:bg-stone-100 transition-all shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>3D 코디 모델 불러오기 (약 21MB)</span>
                </button>
              </div>
              <p className="text-[11px] text-stone-300 mt-2.5">
                전신 · 상체 핏 · 측면 · 뒷모습 카메라 프리셋 및 날씨 조명 3종 제공
              </p>
            </div>

            <div className="relative z-10 px-5 pb-4 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-300">
              <span>초기 네트워크 절약 (0MB 자동 다운로드)</span>
              <span aria-hidden="true">·</span>
              <span>원하는 시점에 3D 뷰어 활성화 가능</span>
            </div>
          </div>
        ) : (
          <>
            {/* Dedicated Isolated WebGL Mount (never overlays HUD inside) */}
            <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* Top-Left Viewport Info + Top-Right Unload Button */}
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
              <div
                className="px-3.5 py-2 rounded-xl border border-white/10"
                style={{ backgroundColor: 'rgba(18, 16, 14, 0.72)' }}
              >
                <div className="text-sm font-bold text-stone-100 flex items-center gap-1.5">
                  {theme?.weatherEffect === 'snow' && (
                    <Snowflake className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  )}
                  <span>가을 코디 3D 착장 스튜디오</span>
                </div>
                <div className="text-xs text-stone-300 mt-0.5 flex flex-wrap items-center gap-1.5">
                  <span>드래그 회전</span>
                  <span aria-hidden="true">·</span>
                  <span>스크롤 확대/축소</span>
                  {theme && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {theme.seasonKorean.split(' ')[0]} {theme.isDaytime ? '낮' : '밤'} 조명
                        {theme.weatherEffect === 'snow' ? ' · 3D 눈 내림' : ' 적용'}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <button
                onClick={handleCloseViewer}
                className="pointer-events-auto px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-100 border border-white/15 hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
                style={{ backgroundColor: 'rgba(18, 16, 14, 0.78)' }}
              >
                3D 뷰어 닫기
              </button>
            </div>

            {/* Loading Overlay */}
            {!isLoaded && !loadError && (
              <div
                className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center"
                style={{ backgroundColor: 'rgba(24, 18, 14, 0.84)' }}
              >
                <RotateCw className="w-7 h-7 text-amber-300 animate-spin mb-3" />
                <p className="text-sm font-bold text-white">3D 코디 모델 불러오는 중 (약 21MB)...</p>
                <p className="text-xs text-stone-300 mt-1 tabular-nums">
                  {loadProgress > 0 ? `${loadProgress}% 로드 완료` : 'GLB 지오메트리 및 원단 텍스처 준비 중'}
                </p>
                <div className="w-56 h-1.5 rounded-full bg-white/15 overflow-hidden mt-3">
                  <div
                    className="h-full bg-amber-300 transition-all duration-200"
                    style={{ width: `${Math.max(12, loadProgress)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Error / Context Lost Fallback */}
            {(loadError || contextLost) && (
              <div
                className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center"
                style={{ backgroundColor: 'rgba(24, 18, 14, 0.92)' }}
              >
                <Box className="w-8 h-8 text-stone-300 mb-3" />
                <p className="text-sm font-bold text-white">
                  {contextLost
                    ? '3D 그래픽 컨텍스트가 일시 중단되었습니다.'
                    : loadError}
                </p>
                <p className="text-xs text-stone-300 mt-1">
                  추천 코디 및 숏폼 룩북 카드에서 실사 스타일을 바로 확인하실 수 있습니다.
                </p>
                <button
                  onClick={handleCloseViewer}
                  className="mt-4 px-4 py-2 rounded-lg text-xs font-bold bg-white text-stone-900 cursor-pointer"
                >
                  미리보기로 돌아가기
                </button>
              </div>
            )}

            {/* Collapsible Unified Bottom Control Dock (Zero Viewport Occlusion, No backdrop-blur over WebGL) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center w-[94%] max-w-4xl">
              <button
                onClick={() => setIsDockOpen((prev) => !prev)}
                className="mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg rounded-b-md text-xs font-semibold text-stone-200 border border-white/15 cursor-pointer transition-colors hover:text-white whitespace-nowrap"
                style={{ backgroundColor: 'rgba(20, 18, 16, 0.86)' }}
              >
                {isDockOpen ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span>3D 컨트롤 접기</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>3D 컨트롤 열기</span>
                  </>
                )}
              </button>

              {isDockOpen && (
                <div
                  className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 py-2.5 rounded-2xl border border-white/15 shadow-lg text-xs max-w-full"
                  style={{ backgroundColor: 'rgba(20, 18, 16, 0.88)' }}
                >
                  {/* Camera Angle Presets */}
                  <div className="flex flex-wrap items-center justify-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-stone-400 mr-1 hidden sm:block shrink-0" />
                    {CAMERA_PRESETS.map((preset) => {
                      const isActive = activePreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          onClick={() => applyCameraPreset(preset.id)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          style={{
                            backgroundColor: isActive ? '#F5EBE0' : 'rgba(255,255,255,0.08)',
                            color: isActive ? '#1C1917' : '#E7E5E4',
                          }}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <span aria-hidden="true" className="hidden md:block w-px h-5 bg-white/15" />

                  {/* Lighting Mood Switcher */}
                  <div className="flex flex-wrap items-center justify-center gap-1">
                    <Sun className="w-3.5 h-3.5 text-stone-400 mr-1 hidden sm:block shrink-0" />
                    {[
                      { id: 'weather' as const, label: '날씨 조명' },
                      { id: 'daylight' as const, label: '스튜디오 주광' },
                      { id: 'golden' as const, label: '가을 노을' },
                    ].map((mode) => {
                      const isActive = lightingMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          onClick={() => setLightingMode(mode.id)}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          style={{
                            backgroundColor: isActive ? '#D97706' : 'rgba(255,255,255,0.08)',
                            color: '#FFFFFF',
                          }}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>

                  <span aria-hidden="true" className="hidden md:block w-px h-5 bg-white/15" />

                  {/* Auto Rotate & Reset View */}
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    <button
                      onClick={() => setAutoRotate((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-100 bg-white/10 hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {autoRotate ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      <span>{autoRotate ? '회전 멈춤' : '자동 회전'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setLightingMode('weather');
                        applyCameraPreset('front');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-200 bg-white/10 hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title="카메라 시점 초기화"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>초기화</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
