import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// ----------------------------------------
// 1) Pilares: Escena, Cámara, Renderizador
// ----------------------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f1a);

// Cámara con perspectiva: FOV modificado (no default)
const camera = new THREE.PerspectiveCamera(
  62, // FOV (default suele ser 50) -> aquí se modifica a 62
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// Mover cámara en Z (si queda en 0,0,0 no verás la escena)
camera.position.set(0, 1.6, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Sombras (para volumen real)
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// ----------------------------------------
// 2) Estructura compuesta: mínimo 3 figuras
//    (escultura/tótem abstracto)
// ----------------------------------------

// Grupo principal (composición coherente)
const sculpture = new THREE.Group();
scene.add(sculpture);

// Suelo para ver sombras (opcional pero mejora la percepción 3D)
const floorGeo = new THREE.PlaneGeometry(30, 30);
const floorMat = new THREE.MeshStandardMaterial({
  color: 0x0f172a,
  roughness: 0.95,
  metalness: 0.0,
});
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.5;
floor.receiveShadow = true;
scene.add(floor);

// Materiales (prohibido MeshBasicMaterial)
// Usaremos MeshStandardMaterial y MeshPhongMaterial
const metalStandard = new THREE.MeshStandardMaterial({
  color: 0x6ee7ff,
  metalness: 0.85,
  roughness: 0.25,
});

const stoneStandard = new THREE.MeshStandardMaterial({
  color: 0x9ca3af,
  metalness: 0.05,
  roughness: 0.9,
});

const glossyPhong = new THREE.MeshPhongMaterial({
  color: 0xff6b6b,
  shininess: 120,
  specular: 0xffffff,
});

// Figura 1: Cilindro (base del tótem)
const baseGeo = new THREE.CylinderGeometry(1.1, 1.4, 1.2, 48);
const base = new THREE.Mesh(baseGeo, stoneStandard);
base.position.set(0, -0.6, 0);
base.castShadow = true;
base.receiveShadow = true;
sculpture.add(base);

// Figura 2: Esfera (núcleo)
const coreGeo = new THREE.SphereGeometry(0.85, 48, 48);
const core = new THREE.Mesh(coreGeo, metalStandard);
core.position.set(0, 0.45, 0);
core.castShadow = true;
sculpture.add(core);

// Figura 3: Torus (anillo)
const ringGeo = new THREE.TorusGeometry(1.35, 0.18, 18, 80);
const ring = new THREE.Mesh(ringGeo, glossyPhong);
ring.position.set(0, 0.55, 0);
ring.rotation.x = Math.PI / 2.6;
ring.castShadow = true;
sculpture.add(ring);

// Figura 4 (extra): Cubo inclinado “satélite”
const cubeGeo = new THREE.BoxGeometry(0.65, 0.65, 0.65);
const cubeMat = new THREE.MeshStandardMaterial({
  color: 0xa78bfa,
  metalness: 0.35,
  roughness: 0.45,
});
const satellite = new THREE.Mesh(cubeGeo, cubeMat);
satellite.position.set(2.0, 0.85, 0);
satellite.rotation.set(0.4, 0.2, 0.1);
satellite.castShadow = true;
sculpture.add(satellite);

// ----------------------------------------
// 3) Iluminación mixta: Ambient + Directional + Point
// ----------------------------------------

// AmbientLight suave (para no dejar negro absoluto)
const ambient = new THREE.AmbientLight(0xffffff, 0.35);
scene.add(ambient);

// DirectionalLight (simula “sol” con sombras)
const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
dirLight.position.set(4.5, 6.5, 3.5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 30;
dirLight.shadow.camera.left = -8;
dirLight.shadow.camera.right = 8;
dirLight.shadow.camera.top = 8;
dirLight.shadow.camera.bottom = -8;
scene.add(dirLight);

// PointLight (luz puntual coloreada para brillos y volumen)
const pointLight = new THREE.PointLight(0x7c3aed, 1.3, 20);
pointLight.position.set(-3, 2.5, 2.5);
pointLight.castShadow = true;
scene.add(pointLight);

// Pequeño “helper” visual de la luz puntual (opcional)
const pointGlow = new THREE.Mesh(
  new THREE.SphereGeometry(0.08, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0x7c3aed }) // Esto NO es parte del “objeto principal”; es un marcador.
);
pointGlow.position.copy(pointLight.position);
scene.add(pointGlow);

// ----------------------------------------
// 4) Animación: requestAnimationFrame + rotaciones X/Y
// ----------------------------------------
let t = 0;

function animate() {
  requestAnimationFrame(animate);

  t += 0.01;

  // Rotación del grupo principal (X e Y)
  sculpture.rotation.y += 0.006;
  sculpture.rotation.x += 0.003;

  // Rotaciones a distintas velocidades (para riqueza visual)
  ring.rotation.z += 0.02;
  core.rotation.y += 0.015;

  // Movimiento orbital del satélite
  satellite.position.x = Math.cos(t) * 2.1;
  satellite.position.z = Math.sin(t) * 2.1;
  satellite.rotation.x += 0.02;
  satellite.rotation.y += 0.01;

  // “Respiración” leve de la luz puntual
  pointLight.intensity = 1.1 + Math.sin(t * 1.2) * 0.25;

  renderer.render(scene, camera);
}

animate();

// ----------------------------------------
// 5) Responsive: resize para cámara y renderer
// ----------------------------------------
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
