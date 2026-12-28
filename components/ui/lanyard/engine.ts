import type { MutableRefObject } from "react";
import * as THREE from "three";
import { triggerMobileHaptic } from "@/lib/haptics";
import {
  buildBandGeometry,
  buildCardGeometry,
  buildClampGeometry,
  buildEnvironment,
  buildGrainTexture,
  buildWeaveTexture,
  cardLayout,
  clamp,
  loadImage,
  makeCanvasTexture,
  mix,
  paintFace,
  paintStrap,
  parseColor,
} from "./geometry";
import {
  configureSimulation,
  createSimulation,
  placeHanging,
  stepSimulation,
} from "./physics";
import {
  ANCHORS,
  BAND_BEND,
  BAND_COLUMNS,
  BEVEL,
  CLAMP_BODY,
  EYELET_RADIUS,
  FACE_WIDTH,
  FINISHES,
  FLIP_SPIN,
  FOIL_FRAGMENT_BODY,
  FOIL_FRAGMENT_HEAD,
  FOIL_VERTEX_BODY,
  FOIL_VERTEX_HEAD,
  FOV,
  JOINTS,
  METALS,
  RING_RADIUS,
  RING_TUBE,
  SAMPLES,
  STRAP_WIDTH,
  THICKNESS,
} from "./shaders";
import type { AppliedState, LanyardSettings, PhysicsConfig } from "./types";

interface PressState {
  x: number;
  y: number;
  time: number;
  point: THREE.Vector3;
}

export interface LanyardEngine {
  apply: () => void;
  destroy: () => void;
}

export function createLanyardEngine(
  container: HTMLElement,
  settingsRef: MutableRefObject<LanyardSettings>,
): LanyardEngine | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const canvas = renderer.domElement;
  canvas.className = "lanyard-canvas";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene();
  const environment = buildEnvironment(renderer);
  scene.environment = environment.texture;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(-2.5, 4, 6);
  const fillLight = new THREE.DirectionalLight(0xffffff, 0.35);
  fillLight.position.set(3, -1, 4);
  scene.add(keyLight, fillLight);

  const imageCache = new Map<string, Promise<HTMLImageElement | null>>();
  const images: {
    front: HTMLImageElement | null;
    back: HTMLImageElement | null;
    strap: HTMLImageElement | null;
  } = { front: null, back: null, strap: null };

  const frontCanvas = document.createElement("canvas");
  const backCanvas = document.createElement("canvas");
  const strapCanvas = document.createElement("canvas");
  const frontTexture = makeCanvasTexture(frontCanvas, anisotropy);
  const backTexture = makeCanvasTexture(backCanvas, anisotropy);
  const strapTexture = makeCanvasTexture(strapCanvas, anisotropy);
  strapTexture.wrapS = THREE.ClampToEdgeWrapping;
  strapTexture.wrapT = THREE.RepeatWrapping;
  const grain = buildGrainTexture();
  const weave = buildWeaveTexture();

  const foilUniforms = {
    foilStrength: { value: 0 },
    foilAspect: { value: 1.4 },
    foilKey: { value: new THREE.Vector3() },
    foilFill: { value: new THREE.Vector3() },
    foilTop: { value: new THREE.Vector3() },
  };

  const injectFoil = (shader: THREE.WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, foilUniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${FOIL_VERTEX_HEAD}`)
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>\n${FOIL_VERTEX_BODY}`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${FOIL_FRAGMENT_HEAD}`)
      .replace(
        "#include <opaque_fragment>",
        `${FOIL_FRAGMENT_BODY}\n#include <opaque_fragment>`,
      );
  };

  const frontMaterial = new THREE.MeshPhysicalMaterial({
    map: frontTexture,
    normalMap: grain,
    normalScale: new THREE.Vector2(0.06, 0.06),
  });
  const backMaterial = new THREE.MeshPhysicalMaterial({
    map: backTexture,
    normalMap: grain,
    normalScale: new THREE.Vector2(0.06, 0.06),
  });
  frontMaterial.onBeforeCompile = injectFoil;
  backMaterial.onBeforeCompile = injectFoil;
  const edgeMaterial = new THREE.MeshPhysicalMaterial();
  const metalMaterial = new THREE.MeshStandardMaterial({ metalness: 1 });
  const bandMaterial = new THREE.MeshPhysicalMaterial({
    map: strapTexture,
    normalMap: weave,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.68,
    sheen: 1,
    sheenRoughness: 0.42,
    sheenColor: new THREE.Color(0.32, 0.32, 0.34),
    side: THREE.DoubleSide,
  });

  const cardGroup = new THREE.Group();
  const bodyMesh = new THREE.Mesh(undefined, edgeMaterial);
  const frontMesh = new THREE.Mesh(undefined, frontMaterial);
  const backMesh = new THREE.Mesh(undefined, backMaterial);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 18, 72),
    metalMaterial,
  );
  ring.rotation.y = Math.PI / 2 - 0.7;
  cardGroup.add(bodyMesh, frontMesh, backMesh, ring);
  scene.add(cardGroup);

  const bandGeometry = buildBandGeometry(SAMPLES);
  const band = new THREE.Mesh(bandGeometry, bandMaterial);
  band.frustumCulled = false;
  scene.add(band);

  const clampGroup = new THREE.Group();
  const clampMesh = new THREE.Mesh(
    buildClampGeometry(STRAP_WIDTH),
    metalMaterial,
  );
  clampMesh.position.y = EYELET_RADIUS + CLAMP_BODY / 2 - 0.004;
  const eyelet = new THREE.Mesh(
    new THREE.TorusGeometry(EYELET_RADIUS, 0.0105, 14, 40),
    metalMaterial,
  );
  clampGroup.add(clampMesh, eyelet);
  scene.add(clampGroup);

  const sim = createSimulation();
  const controls: THREE.Vector3[] = [];
  const mouth = new THREE.Vector3();
  const tuck = new THREE.Vector3();
  const curve = new THREE.CatmullRomCurve3(controls, false, "centripetal");
  const view = { width: 1, height: 1 };
  let layout = cardLayout("portrait", 0.3);
  let applied: AppliedState = {};
  let strapScale = STRAP_WIDTH;
  let tileRatio = 2;
  let raf = 0;
  let last = performance.now();
  let time = 0;
  let visible = true;
  let alive = true;
  let placed = false;
  let hovering = false;
  let press: PressState | null = null;
  let imageToken = 0;
  const reducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  const tempVecA = new THREE.Vector3();
  const tempVecB = new THREE.Vector3();
  const tempVecC = new THREE.Vector3();

  const physics = (): PhysicsConfig => {
    const s = settingsRef.current;
    const gravity = 40 * clamp(s.gravity, 0, 3);
    const weight = Math.max(gravity, 20);
    const springy = clamp(s.elasticity, 0, 1);
    const settle = clamp(s.damping, 0, 1);
    return {
      gravity,
      hold: weight * mix(2.2, 5.5, springy),
      stiffness: weight * 10 * JOINTS,
      spring: weight * mix(0.1, 0.4, springy) * JOINTS,
      bandDamping: weight * mix(0.3, 0.08, springy) * JOINTS,
      linearDrag: 0.25 * Math.pow(16, settle),
      angularDrag: 0.5 * Math.pow(12, settle),
      air: 0.15,
      broadside: 0.5,
      spinAir: 0.03,
      nodeDrag: 2,
      nodeAir: 0.2,
      twist: 30,
      twistDamping: 3,
      grip: 40,
      gripDamping: 6,
      breeze: reducedMotion ? 0 : clamp(s.breeze, 0, 1),
    };
  };

  const points = Array.from({ length: SAMPLES }, () => new THREE.Vector3());
  const sides = Array.from({ length: SAMPLES }, () => new THREE.Vector3());
  const bends = BAND_BEND.map((angle) => [Math.cos(angle), Math.sin(angle)]);
  const work = {
    tangent: new THREE.Vector3(),
    toCamera: new THREE.Vector3(),
    basis: new THREE.Matrix4(),
    up: new THREE.Vector3(),
    across: new THREE.Vector3(),
    facing: new THREE.Vector3(),
    end: new THREE.Vector3(),
  };

  const updateBand = () => {
    const hang = sim.nodes[JOINTS];
    const reach = EYELET_RADIUS + CLAMP_BODY + 0.05;
    let guide = JOINTS - 1;
    while (guide > 0 && sim.nodes[guide].distanceTo(hang) < reach * 1.1) {
      guide--;
    }
    const axis = work.up.subVectors(sim.nodes[guide], hang);
    if (axis.lengthSq() < 1e-8) {
      axis.set(0, 1, 0).applyQuaternion(sim.body.quaternion);
    }
    axis.normalize();
    mouth.copy(hang).addScaledVector(axis, reach);
    tuck.copy(hang).addScaledVector(axis, EYELET_RADIUS + CLAMP_BODY * 0.35);
    controls.length = 0;
    for (let i = 0; i <= guide; i++) controls.push(sim.nodes[i]);
    controls.push(mouth, tuck);
    curve.updateArcLengths();
    for (let i = 0; i < SAMPLES; i++) {
      curve.getPointAt(i / (SAMPLES - 1), points[i]);
    }
    const length = curve.getLength();
    const held = 1 - mouth.distanceTo(tuck) / Math.max(length, 0.001);
    const position = bandGeometry.getAttribute("position");
    const normal = bandGeometry.getAttribute("normal");
    const uv = bandGeometry.getAttribute("uv");
    const columns = BAND_COLUMNS.length;
    const restLength = sim.rest * JOINTS;
    const width =
      strapScale /
      Math.pow(Math.max(1, length / Math.max(restLength, 0.001)), 0.35);
    const repeats = restLength / (strapScale * tileRatio);
    const { tangent, toCamera, across, facing } = work;

    for (let i = 0; i < SAMPLES; i++) {
      tangent.subVectors(
        points[Math.min(SAMPLES - 1, i + 1)],
        points[Math.max(0, i - 1)],
      );
      if (tangent.lengthSq() < 1e-12) tangent.set(0, -1, 0);
      tangent.normalize();
      toCamera.subVectors(camera.position, points[i]).normalize();
      const side = sides[i].crossVectors(toCamera, tangent);
      if (side.lengthSq() < 1e-10) {
        side.copy(i > 0 ? sides[i - 1] : tempVecA.set(1, 0, 0));
      }
      side.normalize();
      if (i > 0 && side.dot(sides[i - 1]) < 0) side.negate();
      const angle =
        -sim.twist * Math.pow(Math.min(1, i / (SAMPLES - 1) / held), 1.3);
      facing.crossVectors(tangent, side);
      across
        .copy(side)
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(facing, Math.sin(angle));
      facing.crossVectors(tangent, across);
      const p = points[i];
      const v = (1 - i / (SAMPLES - 1)) * repeats;
      for (let c = 0; c < columns; c++) {
        const k = i * columns + c;
        const offset = (BAND_COLUMNS[c] - 0.5) * width;
        const [bendCos, bendSin] = bends[c];
        position.setXYZ(
          k,
          p.x + across.x * offset,
          p.y + across.y * offset,
          p.z + across.z * offset,
        );
        normal.setXYZ(
          k,
          facing.x * bendCos + across.x * bendSin,
          facing.y * bendCos + across.y * bendSin,
          facing.z * bendCos + across.z * bendSin,
        );
        uv.setXY(k, BAND_COLUMNS[c], v);
      }
    }
    work.end.copy(across);
    position.needsUpdate = true;
    normal.needsUpdate = true;
    uv.needsUpdate = true;

    across
      .copy(work.end)
      .addScaledVector(axis, -work.end.dot(axis))
      .normalize();
    facing.crossVectors(across, axis).normalize();
    work.basis.makeBasis(across, axis, facing);
    clampGroup.quaternion.setFromRotationMatrix(work.basis);
    clampGroup.position.copy(hang);
  };

  const render = () => {
    cardGroup.position.copy(sim.body.position);
    cardGroup.quaternion.copy(sim.body.quaternion);
    updateBand();
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    raf = 0;
    if (!alive) return;
    const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000));
    last = now;
    time += dt;
    const current = physics();
    stepSimulation(sim, dt, current, time);
    const body = sim.body;
    if (
      !Number.isFinite(
        body.position.x + body.position.y + body.position.z + body.quaternion.w,
      )
    ) {
      sim.grab = null;
      placeHanging(sim, layout, false);
    }
    render();
    const resting = sim.calm > 1.2 && !sim.grab && current.breeze === 0;
    if (visible && !resting) raf = requestAnimationFrame(tick);
  };

  const start = () => {
    if (raf || !visible || !alive) return;
    sim.calm = 0;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  const paintFaces = () => {
    const s = settingsRef.current;
    const color = parseColor(s.cardColor, [1, 1, 1]);
    const width = FACE_WIDTH;
    const height = Math.round((FACE_WIDTH * layout.height) / layout.width);
    if (frontCanvas.width !== width || frontCanvas.height !== height) {
      frontCanvas.width = width;
      frontCanvas.height = height;
      backCanvas.width = width;
      backCanvas.height = height;
      frontTexture.dispose();
      backTexture.dispose();
    }
    paintFace(frontCanvas, images.front, color, s.imageFit);
    paintFace(backCanvas, images.back || images.front, color, s.imageFit);
    frontTexture.needsUpdate = true;
    backTexture.needsUpdate = true;
    start();
  };

  const repaintStrap = () => {
    const s = settingsRef.current;
    tileRatio = paintStrap(
      strapCanvas,
      images.strap,
      parseColor(s.strapColor, [0.07, 0.07, 0.07]),
    );
    weave.repeat.set(2, 2 * tileRatio);
    strapTexture.dispose();
    strapTexture.needsUpdate = true;
    start();
  };

  const frameView = () => {
    const s = settingsRef.current;
    const aspect = view.width / view.height;
    let viewHeight = layout.height / clamp(s.size, 0.15, 0.9);
    const minimumWidth = layout.width / 0.72;
    if (viewHeight * aspect < minimumWidth) viewHeight = minimumWidth / aspect;
    const viewWidth = viewHeight * aspect;
    camera.aspect = aspect;
    camera.position.set(0, 0, viewHeight / 2 / Math.tan((FOV * Math.PI) / 360));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    foilUniforms.foilKey.value
      .set(-2.5, 4, 6)
      .normalize()
      .transformDirection(camera.matrixWorldInverse);
    foilUniforms.foilFill.value
      .set(3, -1, 4)
      .normalize()
      .transformDirection(camera.matrixWorldInverse);
    foilUniforms.foilTop.value
      .set(0.5, 4.5, 8)
      .normalize()
      .transformDirection(camera.matrixWorldInverse);
    const anchorRatio =
      typeof s.anchor === "number"
        ? clamp(s.anchor, 0, 1)
        : (ANCHORS[s.anchor] ?? 0.5);
    const anchorX = (anchorRatio - 0.5) * viewWidth;
    const anchorY = viewHeight / 2 + 0.2;
    const cardTop =
      viewHeight / 2 - viewHeight * mix(0.12, 0.42, clamp(s.strapLength, 0, 1));
    const hangTop = cardTop + (layout.hangY - layout.height / 2);
    sim.anchor.set(anchorX, anchorY, 0);
    configureSimulation(sim, layout, anchorY - hangTop);
    sim.nodes[0].copy(sim.anchor);
    sim.previous[0].copy(sim.anchor);
  };

  const apply = () => {
    const s = settingsRef.current;
    const layoutKey = `${s.orientation}|${s.cornerRadius}`;
    if (layoutKey !== applied.layoutKey) {
      layout = cardLayout(s.orientation, s.cornerRadius);
      const geometry = buildCardGeometry(layout);
      bodyMesh.geometry.dispose();
      frontMesh.geometry.dispose();
      backMesh.geometry.dispose();
      bodyMesh.geometry = geometry.body;
      frontMesh.geometry = geometry.face;
      backMesh.geometry = geometry.face.clone();
      frontMesh.position.z = THICKNESS / 2 + BEVEL + 0.0006;
      backMesh.rotation.y = Math.PI;
      backMesh.position.z = -(THICKNESS / 2 + BEVEL + 0.0006);
      ring.position.set(0, layout.ringY, 0);
      applied.framingKey = "";
    }
    const framingKey = `${layoutKey}|${s.size}|${s.anchor}|${s.strapLength}|${view.width}|${view.height}`;
    if (framingKey !== applied.framingKey) {
      frameView();
      if (!placed) {
        placeHanging(sim, layout, s.intro && !reducedMotion);
        placed = true;
      } else if (layoutKey !== applied.layoutKey) {
        placeHanging(sim, layout, false);
      }
    }

    const imageKey = `${s.frontImage}|${s.backImage}|${s.strapImage}`;
    if (imageKey !== applied.imageKey) {
      const token = ++imageToken;
      Promise.all([
        loadImage(imageCache, s.frontImage),
        loadImage(imageCache, s.backImage),
        loadImage(imageCache, s.strapImage),
      ]).then(([front, back, strap]) => {
        if (!alive || token !== imageToken) return;
        images.front = front;
        images.back = back;
        images.strap = strap;
        paintFaces();
        repaintStrap();
      });
    }
    const faceKey = `${layoutKey}|${s.cardColor}|${s.imageFit}`;
    if (faceKey !== applied.faceKey) paintFaces();
    if (s.strapColor !== applied.strapColor) repaintStrap();

    const finish = FINISHES[s.finish] ?? FINISHES.glossy;
    const card = parseColor(s.cardColor, [1, 1, 1]);
    [frontMaterial, backMaterial].forEach((material) => {
      material.roughness = finish.roughness;
      material.metalness = finish.metalness;
      material.clearcoat = finish.clearcoat;
      material.clearcoatRoughness = finish.clearcoatRoughness;
      material.anisotropy = finish.anisotropy;
    });
    foilUniforms.foilStrength.value = finish.foil;
    foilUniforms.foilAspect.value = layout.height / layout.width;
    edgeMaterial.color.setRGB(
      card[0] * 0.92,
      card[1] * 0.92,
      card[2] * 0.92,
      THREE.SRGBColorSpace,
    );
    edgeMaterial.roughness = Math.min(finish.roughness, 0.35);
    edgeMaterial.metalness = finish.metalness;
    edgeMaterial.clearcoat = 1;
    edgeMaterial.clearcoatRoughness = 0.08;
    const metalLook = METALS[s.metal] ?? METALS.silver;
    metalMaterial.color.set(metalLook.color);
    metalMaterial.roughness = metalLook.roughness;
    strapScale = STRAP_WIDTH * clamp(s.strapWidth, 0.4, 2);
    if (strapScale !== applied.strapScale) {
      clampMesh.geometry.dispose();
      clampMesh.geometry = buildClampGeometry(strapScale);
    }
    canvas.style.touchAction = s.interactive ? "pan-y" : "auto";

    applied = {
      layoutKey,
      framingKey,
      imageKey,
      faceKey,
      strapColor: s.strapColor,
      strapScale,
    };
    start();
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const toPointer = (event: { clientX: number; clientY: number }) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
  };

  const pickCard = () => {
    cardGroup.updateMatrixWorld();
    const hits = raycaster.intersectObjects(
      [bodyMesh, frontMesh, backMesh],
      false,
    );
    return hits[0] ?? null;
  };

  const isBlockedTarget = (target: EventTarget | null) =>
    target instanceof Element &&
    Boolean(target.closest('[role="dialog"], header, [data-lanyard-ignore]'));

  const isInsideCanvas = (event: { clientX: number; clientY: number }) => {
    const rect = canvas.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom
    );
  };

  let appliedCursor = "";
  let suppressClick = false;
  let suppressTimer: ReturnType<typeof setTimeout> | null = null;

  const setCursor = (value: string) => {
    if (appliedCursor === value) return;
    appliedCursor = value;
    document.body.style.cursor = value;
  };

  const flip = (point: THREE.Vector3) => {
    const body = sim.body;
    const up = tempVecA.set(0, 1, 0).applyQuaternion(body.quaternion);
    let direction = sim.turn > 0 ? -1 : 1;
    if (sim.turn === 0) {
      const away = tempVecC.subVectors(point, camera.position).normalize();
      direction =
        tempVecB.subVectors(point, body.position).cross(away).dot(up) < 0
          ? -1
          : 1;
    }
    sim.turn = sim.turn === 0 ? Math.PI * direction : 0;
    body.angular.addScaledVector(up, FLIP_SPIN * direction);
    triggerMobileHaptic("medium");
  };

  const onPointerDown = (event: PointerEvent) => {
    if (!settingsRef.current.interactive || event.button > 0) return;
    if (isBlockedTarget(event.target) || !isInsideCanvas(event)) return;
    toPointer(event);
    const hit = pickCard();
    if (!hit) return;
    triggerMobileHaptic("light");
    sim.grab = {
      local: hit.point
        .clone()
        .sub(sim.body.position)
        .applyQuaternion(sim.body.quaternion.clone().invert()),
      rotation: sim.body.quaternion.clone(),
      reach: hit.distance,
      from: hit.point.clone(),
      target: hit.point.clone(),
    };
    press = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
      point: hit.point.clone(),
    };
    setCursor("grabbing");
    event.preventDefault();
    start();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!settingsRef.current.interactive) return;
    if (sim.grab) {
      toPointer(event);
      if (
        press &&
        Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6
      ) {
        press = null;
      }
      raycaster.ray.at(sim.grab.reach, sim.grab.target);
      start();
      return;
    }
    if (event.pointerType === "touch") return;
    if (isBlockedTarget(event.target) || !isInsideCanvas(event)) {
      hovering = false;
      setCursor("");
      return;
    }
    toPointer(event);
    hovering = Boolean(pickCard());
    setCursor(hovering ? "grab" : "");
  };

  const onPointerUp = (event: PointerEvent) => {
    if (!sim.grab) return;
    sim.grab = null;
    if (
      press &&
      event.type === "pointerup" &&
      performance.now() - press.time < 450
    ) {
      flip(press.point);
    }
    if (event.type === "pointerup") {
      suppressClick = true;
      if (suppressTimer) clearTimeout(suppressTimer);
      suppressTimer = setTimeout(() => {
        suppressClick = false;
        suppressTimer = null;
      }, 0);
    }
    press = null;
    setCursor(hovering && event.pointerType !== "touch" ? "grab" : "");
    start();
  };

  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClick) return;
    suppressClick = false;
    if (suppressTimer) {
      clearTimeout(suppressTimer);
      suppressTimer = null;
    }
    event.preventDefault();
    event.stopPropagation();
  };

  const onTouchStart = (event: TouchEvent) => {
    if (!settingsRef.current.interactive || event.touches.length !== 1) return;
    if (isBlockedTarget(event.target)) return;
    const touch = event.touches[0];
    if (!isInsideCanvas(touch)) return;
    toPointer(touch);
    if (pickCard()) event.preventDefault();
  };

  window.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("click", onClickCapture, true);
  window.addEventListener("touchstart", onTouchStart, { passive: false });

  const resize = () => {
    view.width = Math.max(1, container.clientWidth);
    view.height = Math.max(1, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(view.width, view.height, false);
    apply();
    render();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return;
    visible = entry.isIntersecting;
    if (visible) start();
  });
  intersectionObserver.observe(container);
  const onVisibility = () => {
    if (!document.hidden) start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  resize();

  const destroy = () => {
    alive = false;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    if (suppressTimer) clearTimeout(suppressTimer);
    if (appliedCursor) document.body.style.cursor = "";
    window.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    window.removeEventListener("click", onClickCapture, true);
    window.removeEventListener("touchstart", onTouchStart);
    [bodyMesh, frontMesh, backMesh, ring, clampMesh, eyelet, band].forEach(
      (mesh) => mesh.geometry?.dispose(),
    );
    [
      frontMaterial,
      backMaterial,
      edgeMaterial,
      metalMaterial,
      bandMaterial,
    ].forEach((material) => material.dispose());
    [frontTexture, backTexture, strapTexture, grain, weave].forEach((texture) =>
      texture.dispose(),
    );
    environment.dispose();
    renderer.dispose();
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  };

  return { apply, destroy };
}
