import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import "./style.css";

const app = document.querySelector("#app");
app.innerHTML = `
  <div class="top-text">I love you bubuuuuu bole this is for youuuuu my loveeee😘😍✨💕♾️💜♾️💕✨</div>
  <div class="bottom-text">Tap the bouquet 💐<br><span>Drag to rotate • Pinch to zoom</span></div>
`;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.2, 3.2);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x8b5cf6, 3));

const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(3, 5, 4);
light.castShadow = true;
scene.add(light);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 1.5;
controls.maxDistance = 8;

let bouquet;
const modelPath = `${import.meta.env.BASE_URL}bouquet.glb`;

console.log("Trying to load model from:", modelPath);

new GLTFLoader().load(
  modelPath,

  (gltf) => {
    console.log("✅ Bouquet loaded successfully:", gltf);

    bouquet = gltf.scene;
    bouquet.scale.set(3.8, 3.8, 3.8);
    bouquet.position.set(0, -1.6, 0);

    bouquet.traverse((child) => {
      if (child.isMesh) {
        console.log("Mesh found:", child.name);
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    scene.add(bouquet);
  },

  (progress) => {
    if (progress.total) {
      console.log(`Loading: ${((progress.loaded / progress.total) * 100).toFixed(2)}%`);
    } else {
      console.log("Loading model...");
    }
  },

  (error) => {
    console.error("❌ GLB load error:", error);
    alert("Bouquet failed to load. Open Console and check the red error.");
  }
);

function createHearts() {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "💖" : "💕";
    heart.style.left = `${50 + Math.random() * 30 - 15}%`;
    heart.style.top = `${52 + Math.random() * 10}%`;
    heart.style.animationDelay = `${Math.random() * 0.2}s`;
    heart.style.fontSize = `${18 + Math.random() * 18}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2200);
  }
}

renderer.domElement.addEventListener("pointerdown", createHearts);

function animate() {
  requestAnimationFrame(animate);
  if (bouquet) bouquet.rotation.y += 0.003;
  controls.update();
  renderer.render(scene, camera);
}

animate();

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});