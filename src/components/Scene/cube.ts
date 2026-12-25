import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { MIX, TURNS } from "./moves";
import { cancelFrame, makeCanvas, nextFrame, type Point, type Scene, type Tell } from "./scene";
import { studio } from "./studio";

const axes = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
const smooth = (value: number) => {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
};

// Front, right, back, left, top, bottom: where they look, and which way is up on them
const faces = [
  [new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0)],
  [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)],
  [new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0)],
  [new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0)],
  [new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, -1)],
  [new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1)],
];

/** One sticker: a flat plate with round corners. */
const plate = () => {
  const size = 0.87;
  const r = 0.13;
  const h = size / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-h + r, -h);
  shape.lineTo(h - r, -h);
  shape.absarc(h - r, -h + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(h, h - r);
  shape.absarc(h - r, h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-h + r, h);
  shape.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-h, -h + r);
  shape.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelOffset: -0.012,
    bevelSegments: 2,
    curveSegments: 6,
  });
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / size + 0.5, position.getY(i) / size + 0.5);
  return geometry;
};

export type CubeScene = Scene & {
  print: (pictures: ImageBitmap[]) => void; // Nine stickers for every side, upside down
  show: (at: [mixed: number, side: number]) => void; // How far it is mixed, and which side is in front
  mix: () => void; // Mixes and solves itself once
};

/** A 3D puzzle cube with pictures on its stickers. */
export const startCube = (canvas: HTMLCanvasElement, { still }: { still: boolean }, tell: Tell): CubeScene => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 0.72;
  const sun = new THREE.DirectionalLight("#ffffff", 1.75);
  sun.position.set(-4, 7, 8);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  const plastic = new THREE.MeshPhysicalMaterial({ color: "#0c0c0f", roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.16 });
  const block = new RoundedBoxGeometry(0.985, 0.985, 0.985, 4, 0.095);
  const label = plate();

  // 26 blocks; the one in the middle can never be seen
  const cube = new THREE.Group();
  const blocks: { group: THREE.Group; home: THREE.Vector3; out: number; way: THREE.Vector3 }[] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        if (!x && !y && !z) continue;
        const group = new THREE.Group();
        group.add(new THREE.Mesh(block, plastic));
        cube.add(group);
        blocks.push({ group, home: new THREE.Vector3(x, y, z), out: 0, way: new THREE.Vector3() });
      }

  const stickers: THREE.Texture[] = [];
  faces.forEach(([normal, up]) => {
    const right = up.clone().cross(normal);
    for (let place = 0; place < 9; place++) {
      const at = normal
        .clone()
        .addScaledVector(right, (place % 3) - 1)
        .addScaledVector(up, 1 - Math.floor(place / 3));
      const texture = new THREE.Texture();
      texture.flipY = false;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const mesh = new THREE.Mesh(
        label,
        new THREE.MeshPhysicalMaterial({ map: texture, roughness: 0.42, clearcoat: 0.55, clearcoatRoughness: 0.24 }),
      );
      mesh.matrixAutoUpdate = false;
      mesh.matrix.makeBasis(right, up, normal).setPosition(normal.clone().multiplyScalar(0.488));
      blocks.find(({ home }) => home.distanceToSquared(at) < 0.1)!.group.add(mesh);
      stickers.push(texture);
    }
  });

  const tilt = new THREE.Group();
  tilt.add(cube);
  scene.add(tilt);

  // A soft shadow on the floor
  const dark = makeCanvas();
  dark.width = dark.height = 128;
  const pen = dark.getContext("2d")!;
  const blur = pen.createRadialGradient(64, 64, 8, 64, 64, 64);
  blur.addColorStop(0, "rgb(0 0 0 / 62%)");
  blur.addColorStop(0.45, "rgb(0 0 0 / 34%)");
  blur.addColorStop(1, "rgb(0 0 0 / 0%)");
  pen.fillStyle = blur;
  pen.fillRect(0, 0, 128, 128);
  const shade = new THREE.CanvasTexture(dark);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 5.2),
    new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, toneMapped: false }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -2.1;
  scene.add(floor);

  // Where every block is after 0, 1, 2… turns
  const states = [blocks.map(({ home }) => ({ at: home.clone(), turned: new THREE.Quaternion() }))];
  MIX.forEach(([axis, layer, way]) => {
    const quarter = new THREE.Quaternion().setFromAxisAngle(axes[axis], (way * Math.PI) / 2);
    states.push(
      states[states.length - 1].map(({ at, turned }) =>
        Math.round(at.getComponent(axis)) === layer
          ? { at: at.clone().applyQuaternion(quarter).round(), turned: quarter.clone().multiply(turned) }
          : { at, turned },
      ),
    );
  });

  const wanted = { mixed: still ? 0 : TURNS, side: 0 };
  const now = { ...wanted };
  const spin = { x: 0, y: 0, vx: 0, vy: 0 }; // By hand
  const mouse = new THREE.Vector2(9, 9);
  const lean = { x: 0, y: 0 };
  const ray = new THREE.Raycaster();
  let play = 0; // Seconds since the button was pressed
  let playing = false;
  let pop = 1;
  let wasMixed = !still;
  let held: { x: number; y: number } | null = null;
  let rest = 9;
  let frame = 0;
  let visible = false;
  let ready = false; // It has a size and its stickers
  let alive = true;
  let width = 0;
  let height = 0;
  let last = 0;

  const turn = new THREE.Quaternion();
  const twist = new THREE.Quaternion();
  const place = (mixed: number, side: number) => {
    const full = Math.min(TURNS - 1, Math.floor(mixed));
    const part = mixed >= TURNS ? 1 : mixed - full;
    const [axis, layer, way] = MIX[full];
    turn.setFromAxisAngle(axes[axis], (way * Math.PI * smooth(part)) / 2);
    const gap = 1 + Math.sin(Math.min(1, pop) * Math.PI) * 0.17;
    blocks.forEach((item, index) => {
      const { at, turned } = states[full][index];
      const { position, quaternion } = item.group;
      position.copy(at);
      quaternion.copy(turned);
      if (part > 0 && Math.round(at.getComponent(axis)) === layer) {
        position.applyQuaternion(turn);
        quaternion.premultiply(turn);
      }
      // From one side to the next the upper layer goes first and the others follow, like a twist
      const whole = Math.floor(side);
      const angle = whole + smooth((side - whole) * 1.4 - (1 - Math.round(position.y)) * 0.2);
      twist.setFromAxisAngle(axes[1], (-angle * Math.PI) / 2);
      position.multiplyScalar(gap).applyQuaternion(twist);
      quaternion.premultiply(twist);
      position.addScaledVector(item.way, item.out);
    });
  };

  const draw = (time: number) => {
    const step = Math.min(0.05, (time - last) / 1000 || 0.016);
    last = time;
    const follow = still ? 1 : 1 - Math.exp(-step * 9);
    now.mixed += (wanted.mixed - now.mixed) * follow;
    now.side += (wanted.side - now.side) * follow;
    if (Math.abs(now.mixed) < 0.002) now.mixed = 0;

    let mixed = now.mixed;
    if (playing) {
      play += step;
      mixed = play < 1.3 ? smooth(play / 1.3) * TURNS : Math.max(0, TURNS * (1 - smooth((play - 1.5) / 2.1)));
      if (play > 3.7) playing = false;
    }
    if (mixed > 0.4) wasMixed = true;
    else if (mixed < 0.03 && wasMixed) {
      wasMixed = false; // Solved: the blocks jump apart for a moment
      pop = 0;
    }
    if (pop < 1) pop += step * 1.9;

    if (!held) {
      rest += step;
      spin.y += spin.vy * step;
      spin.x += spin.vx * step;
      spin.vy *= Math.exp(-step * 2.2);
      spin.vx *= Math.exp(-step * 2.2);
      if (rest > 1.1) {
        const home = Math.round(spin.y / (Math.PI * 2)) * Math.PI * 2; // The short way back
        spin.y += (home - spin.y) * step * 3;
        spin.x -= spin.x * step * 3;
      }
    }
    lean.x += ((Math.abs(mouse.x) > 1 ? 0 : mouse.x) - lean.x) * step * 4;
    lean.y += ((Math.abs(mouse.y) > 1 ? 0 : mouse.y) - lean.y) * step * 4;
    const calm = still ? 0 : 1;
    tilt.rotation.x = 0.1 + spin.x - lean.y * 0.12 + Math.sin(time / 1700) * 0.025 * calm;
    tilt.rotation.y = -0.46 - (mixed / TURNS) * 1.9 + spin.y + lean.x * 0.2 + Math.sin(time / 2300) * 0.05 * calm;
    tilt.position.y = Math.sin(time / 1400) * 0.06 * calm;

    // The block under the mouse comes out a little
    let under: THREE.Object3D | null = null;
    if (!held && !playing && mixed < 0.03 && Math.abs(mouse.x) <= 1) {
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(cube.children, true)[0];
      if (hit?.face) {
        under = hit.object.parent;
        const item = blocks.find(({ group }) => group === under)!;
        if (item.out < 0.02) {
          const spot = cube.worldToLocal(hit.point.clone());
          const [x, y, z] = [Math.abs(spot.x), Math.abs(spot.y), Math.abs(spot.z)];
          const axis = x > y && x > z ? 0 : y > z ? 1 : 2;
          item.way.copy(axes[axis]).multiplyScalar(Math.sign(spot.getComponent(axis)));
        }
      }
    }
    blocks.forEach((item) => (item.out += ((item.group === under ? 0.26 : 0) - item.out) * Math.min(1, step * 13)));

    place(Math.min(TURNS, mixed), now.side);
    renderer.render(scene, camera);
    frame = visible && !still ? nextFrame(draw) : 0;
  };
  const wake = () => {
    if (!frame && ready && alive) frame = nextFrame(draw);
  };

  const down = ({ x, y }: Point) => {
    held = { x, y };
    spin.vx = spin.vy = 0;
    tell("held");
    wake();
  };
  const move = ({ x, y, touch }: Point) => {
    if (!touch) mouse.set((x / width) * 2 - 1, 1 - (y / height) * 2);
    if (!held) return;
    const dx = x - held.x;
    const dy = y - held.y;
    held = { x, y };
    spin.y += dx * 0.0085;
    spin.x = Math.max(-1.2, Math.min(1.2, spin.x + dy * 0.0065));
    spin.vy = dx * 0.42;
    spin.vx = 0;
    wake();
  };
  const up = ({ kind }: Point) => {
    if (kind === "leave") mouse.set(9, 9);
    if (!held) return;
    held = null;
    rest = 0;
    spin.vy = Math.max(-9, Math.min(9, spin.vy));
  };

  return {
    size: (size) => {
      [width, height] = size;
      renderer.setPixelRatio(size[2]);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // The whole cube, with some air around it, whatever the shape of the window
      const far = 11.2 / Math.min(1, camera.aspect / 0.98);
      camera.position.set(0, far * 0.27, far * 0.963);
      camera.lookAt(0, -0.2, 0);
      camera.updateProjectionMatrix();
      wake();
    },
    seen: (seen) => {
      visible = seen;
      if (visible) wake();
    },
    point: (point) => (point.kind === "down" ? down : point.kind === "move" ? move : up)(point),
    print: (pictures) => {
      stickers.forEach((texture, index) => {
        (texture.image as ImageBitmap | null)?.close();
        texture.image = pictures[index];
        texture.needsUpdate = true;
      });
      if (ready) return wake();
      void renderer.compileAsync(scene, camera).then(() => {
        ready = true;
        wake();
      });
    },
    show: ([mixed, side]) => {
      wanted.mixed = mixed;
      wanted.side = side;
      wake();
    },
    mix: () => {
      if (still || playing) return;
      playing = true;
      play = 0;
      wake();
    },
    stop: () => {
      alive = false;
      cancelFrame(frame);
      scene.traverse((item) => {
        if (!(item instanceof THREE.Mesh)) return;
        item.geometry.dispose();
        item.material.map?.dispose();
        item.material.dispose();
      });
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
};
