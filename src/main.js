import "./style.css";
import * as THREE from "three";
import { MindARThree } from "mind-ar/dist/mindar-image-three.prod.js";

const mindarThree = new MindARThree({
  container: document.querySelector("#app"),
  imageTargetSrc: "/assets/targets.mind",
});
const { renderer, scene, camera } = mindarThree;
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
const anchor = mindarThree.addAnchor(0);
const torusKnotGeometry = new THREE.TorusKnotGeometry(0.5, 0.15, 100, 16);

// texture loader
const textureLoader = new THREE.TextureLoader();

// texture
const steelAo = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_ao.png",
);
const steelBaseColor = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_preview.jpg",
);
const steelHeight = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_height.png",
);
const steelMetallic = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_metallic.png",
);
const steelNormal = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_normal-ogl.png",
);
const steelRoughness = textureLoader.load(
  "textures/scratched-up-steel-bl/scratched-up-steel_roughness.png",
);

// material
const material = new THREE.MeshStandardMaterial();
material.map = steelBaseColor;
material.aoMap = steelAo;
material.roughnessMap = steelRoughness;
material.metalnessMap = steelMetallic;
material.normalMap = steelNormal;
material.displacementMap = steelHeight;
material.displacementScale = 0.05;

const knot = new THREE.Mesh(torusKnotGeometry, material);

// light
// 1. Add a bright ambient light so everything is visible
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
scene.add(ambientLight);

// 2. Add a directional light that mimics a camera flash
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(0, 1, 1); // Shines slightly from above/front
scene.add(directionalLight);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

anchor.group.add(knot);
const start = async () => {
  try {
    await mindarThree.start();
    console.log("MindAR started successfully!");

    renderer.setAnimationLoop(() => {
      knot.rotation.y += 0.01;
      renderer.render(scene, camera);
    });
  } catch (error) {
    console.error("MindAR failed to start:", error);
  }
};

const startButton = document.querySelector("#startButton");
startButton.addEventListener("click", () => {
  start();
});
const stopButton = document.querySelector("#stopButton");
stopButton.addEventListener("click", () => {
  mindarThree.stop();
  mindarThree.renderer.setAnimationLoop(null);
});
