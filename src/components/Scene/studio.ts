import * as THREE from "three";

/** A room with a few soft lamps. It is only seen as reflections in things that shine. */
export const studio = (renderer: THREE.WebGLRenderer) => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#5c5c62");
  const lamp = (strength: number, size: [number, number], at: [number, number, number]) => {
    const material = new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide });
    material.color.multiplyScalar(strength);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(...size), material);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  lamp(9, [6, 5], [-5, 6, 4]);
  lamp(5, [2, 8], [8, 1, 1]);
  lamp(3.2, [9, 2], [0, 2, 9]);
  lamp(2.4, [3, 6], [-8, -1, -3]);
  const maker = new THREE.PMREMGenerator(renderer);
  const texture = maker.fromScene(scene, 0.03).texture;
  maker.dispose();
  scene.traverse((item) => {
    if (!(item instanceof THREE.Mesh)) return;
    item.geometry.dispose();
    item.material.dispose();
  });
  return texture;
};
