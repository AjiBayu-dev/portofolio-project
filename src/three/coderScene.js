import {
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SpotLight,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Built from models/coder.sculta with `npm run model`.
const MODEL_URL = "/models/coder.glb";

const FOV = 24;
const TARGET = new Vector3(0, 0.66, 0.22);
const VIEW_HEIGHT = 2.1; // metres of scene that must fit vertically...
const VIEW_WIDTH = 1.95; // ...and horizontally
const START_ANGLE = -2.75; // over the shoulder, looking at the screen
const REST_ANGLE = -0.62; // three-quarter view of the face
const INTRO_SECONDS = 2.8;
const STAGE_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 31/20)"; // same as `stage` in tailwind.config.js

const CODE = [
  ["export const ", "developer", " = {"],
  ["  name: ", '"Aji Bayu Permadi"', ","],
  ["  stack: ", '["Laravel", "Vue", "React"]', ","],
  ["  openTo: ", '["jobs", "projects"]', ","],
  ["};"],
  [""],
  ["await ", "developer", ".build(yourIdea);"],
];
const CODE_COLORS = ["#C9D6EE", "#F7B733", "#C9D6EE"];
const CODE_LENGTH = CODE.flat().join("").length;

const createScreen = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 648;
  const ctx = canvas.getContext("2d");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  const draw = (count, cursor) => {
    ctx.fillStyle = "#131C33";
    ctx.fillRect(0, 0, 1024, 648);
    ctx.font = "600 42px ui-monospace, Menlo, Consolas, monospace";
    ctx.textBaseline = "top";
    let left = count;
    let x = 56;
    let y = 60;
    for (const line of CODE) {
      x = 56;
      for (let i = 0; i < line.length && left > 0; i++) {
        const part = line[i].slice(0, left);
        ctx.fillStyle = CODE_COLORS[i];
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
        left -= line[i].length;
      }
      if (left <= 0) break;
      y += 76;
    }
    if (cursor) {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(x + 4, y - 4, 6, 50);
    }
    texture.needsUpdate = true;
  };

  return { texture, draw };
};

const easeInOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

const ANIMATED = ["head", "arm_l", "arm_r", "hand_l", "hand_r", "fl0", "fl1", "fl2", "fr0", "fr1", "fr2"];

/** Joins the meshes that move together and share a material, to cut the number of draw calls. */
const mergeParts = (model) => {
  model.updateMatrixWorld(true);
  const batches = new Map();
  model.traverse((node) => {
    if (!node.isMesh) return;
    let owner = node.parent;
    while (owner !== model && !ANIMATED.includes(owner.name)) owner = owner.parent;
    const key = `${owner.uuid}/${node.material.name}`;
    if (!batches.has(key)) batches.set(key, { owner, material: node.material, nodes: [] });
    batches.get(key).nodes.push(node);
  });
  for (const { owner, material, nodes } of batches.values()) {
    const toOwner = owner.matrixWorld.clone().invert();
    const geometry = mergeGeometries(
      nodes.map((node) =>
        node.geometry.clone().applyMatrix4(toOwner.clone().multiply(node.matrixWorld))
      )
    );
    nodes.forEach((node) => node.removeFromParent());
    const mesh = new Mesh(geometry, material);
    mesh.castShadow = material.name !== "bulb";
    mesh.receiveShadow = true;
    owner.add(mesh);
  }
};

/**
 * Mounts the scene in `container` and resolves to a cleanup function.
 * `above` and `below` are the elements the desk is fitted between when they are stacked with it.
 */
export const createCoderScene = async (container, { above, below }) => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  let gltf;
  try {
    gltf = await new GLTFLoader().loadAsync(MODEL_URL);
  } catch (error) {
    renderer.dispose();
    throw error;
  }
  const model = gltf.scene;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // nothing that moves casts a shadow worth redrawing

  const scene = new Scene();
  scene.add(model);
  mergeParts(model);

  // ---------- Light ----------
  scene.add(new HemisphereLight(new Color("#E8F0FF"), new Color("#7A84A0"), 2.1));
  const sun = new DirectionalLight("#FFFFFF", 2.6);
  sun.position.set(-2.2, 3.4, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.012;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -1.3, right: 1.3, top: 1.5, bottom: -1.3, near: 1, far: 8 });
  scene.add(sun);
  const lamp = new SpotLight("#FFE2AE", 2.2, 2, 0.85, 0.8);
  lamp.position.set(0.44, 0.99, 0.62);
  lamp.target.position.set(0.2, 0.74, 0.5);
  scene.add(lamp, lamp.target);

  // ---------- Laptop screen, on the same hinge as `laptop_lid` ----------
  const screen = createScreen();
  const hinge = new Group();
  hinge.position.set(0, 0.756, 0.628);
  hinge.rotation.x = MathUtils.degToRad(16);
  const display = new Mesh(
    new PlaneGeometry(0.358, 0.2265),
    new MeshBasicMaterial({ map: screen.texture, toneMapped: false })
  );
  display.position.set(0, 0.125, -0.0062);
  display.rotation.y = Math.PI;
  const glow = new PointLight("#9DBBFF", 0.25, 1);
  glow.position.set(0, 0.16, -0.14);
  hinge.add(display, glow);
  scene.add(hinge);

  // ---------- Animated groups from the model ----------
  const part = (name) => model.getObjectByName(name);
  const head = part("head");
  const hands = ["hand_l", "hand_r"].map(part);
  const fingers = ["fl0", "fl1", "fl2", "fr0", "fr1", "fr2"].map(part);

  const pose = (time) => {
    head.rotation.x = 0.13 + Math.sin(time * 0.9) * 0.015;
    head.rotation.y = Math.sin(time * 0.45) * 0.07;
    hands.forEach((hand, i) => {
      hand.rotation.y = Math.sin(time * 1.7 + i * 2) * 0.09;
    });
    fingers.forEach((finger, i) => {
      // Each finger strikes at its own rhythm; max() leaves it resting between strikes.
      finger.rotation.x = Math.max(0, Math.sin(time * (8.5 + (i % 3) * 1.3) + i * 2.1)) * -0.3;
    });
  };

  // ---------- Camera ----------
  const camera = new PerspectiveCamera(FOV, 1, 0.02, 30);
  let distance = 5;
  let shift = 0;
  let angle = still ? REST_ANGLE : START_ANGLE;
  let dragOffset = 0;

  const placeCamera = () => {
    const a = angle + dragOffset;
    camera.position.set(
      TARGET.x + Math.sin(a) * distance,
      TARGET.y + distance * 0.26,
      TARGET.z + Math.cos(a) * distance
    );
    camera.lookAt(TARGET);
  };

  const render = () => {
    placeCamera();
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const tan = Math.tan(MathUtils.degToRad(FOV / 2));

    // Side by side the desk gets the full height; stacked, the space between name and copy.
    let free = height;
    shift = 0;
    if (!window.matchMedia(STAGE_QUERY).matches) {
      const top = above.offsetTop + above.offsetHeight;
      free = Math.max(below.offsetTop - top, 160);
      shift = height / 2 - (top + free / 2);
    }
    const span = Math.max((VIEW_HEIGHT * height) / free, VIEW_WIDTH / camera.aspect);
    distance = span / 2 / tan;
camera.setViewOffset(width, height, 0, shift, width, height);
    render();
  };

  // ---------- Drag to look around ----------
  const canvas = renderer.domElement;
  let dragX = null;
  const onDown = (e) => {
    dragX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (dragX === null) return;
    dragOffset -= (e.clientX - dragX) * 0.008;
    dragX = e.clientX;
    if (still) render();
  };
  const onUp = () => {
    dragX = null;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  // ---------- Loop ----------
  let elapsed = 0;
  let last = null;
  let drawn = "";
  const tick = (now) => {
    // The camera swing runs at full rate; typing at the desk needs only 30 frames a second.
    const busy = elapsed < INTRO_SECONDS || dragX !== null;
    if (!busy && last !== null && now - last < 30) return;
    // Clamped so the intro does not jump after the tab was in the background.
    elapsed += last === null ? 0 : Math.min((now - last) / 1000, 0.1);
    last = now;
    angle = MathUtils.lerp(START_ANGLE, REST_ANGLE, easeInOut(Math.min(elapsed / INTRO_SECONDS, 1)));
    pose(elapsed);
    // Types the snippet, holds it for a while, then starts over.
    const typed = Math.floor(elapsed * 14 + 40) % (CODE_LENGTH + 90);
    const count = Math.min(typed, CODE_LENGTH);
    const cursor = typed < CODE_LENGTH || elapsed % 1 < 0.5;
    if (drawn !== `${count}${cursor}`) {
      screen.draw(count, cursor);
      drawn = `${count}${cursor}`;
    }
    render();
  };

  pose(0);
  screen.draw(CODE_LENGTH, true);
  container.appendChild(canvas);
  renderer.shadowMap.needsUpdate = true;
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const visibility = new IntersectionObserver(([entry]) => {
    if (still) return;
    last = null;
    renderer.setAnimationLoop(entry.isIntersecting ? tick : null);
  });
  visibility.observe(container);

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    visibility.disconnect();
    scene.traverse((node) => {
      if (!node.isMesh) return;
      node.geometry.dispose();
      node.material.dispose();
    });
    screen.texture.dispose();
    renderer.dispose();
    canvas.remove();
  };
};
