import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://unpkg.com/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const el = document.getElementById("viewer3d");
if (el) {
  let exploded = 0, target = 0, angle = 0, dragX = 0, dragY = 0, dragging = false, lastX = 0, lastY = 0;
  document.getElementById("explodeBtn")?.addEventListener("click", () => { target = 1; });
  document.getElementById("resetBtn")?.addEventListener("click", () => { target = 0; dragX = 0; dragY = 0; });

  function runCanvas3D() {
    el.innerHTML = `<canvas id="srdo3dCanvas" style="width:100%;height:100%;display:block;cursor:grab;"></canvas>`;
    const c = document.getElementById("srdo3dCanvas");
    const ctx = c.getContext("2d");
    const resize = () => { c.width = el.clientWidth || 900; c.height = el.clientHeight || 540; };
    resize(); addEventListener("resize", resize);
    c.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    addEventListener("pointerup", () => { dragging = false; });
    addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dragX += (e.clientX - lastX) * 0.01; dragY += (e.clientY - lastY) * 0.006;
      lastX = e.clientX; lastY = e.clientY;
    });
    (function loop() {
      requestAnimationFrame(loop);
      exploded += (target - exploded) * 0.08;
      if (!dragging) angle += 0.012;
      const yaw = angle + dragX, w = c.width, h = c.height, cx = w / 2, cy = h / 2;
      ctx.fillStyle = "#030711"; ctx.fillRect(0, 0, w, h);
      const parts = [
        { title: "ANTENNA & RECOVERY CAP", y: -150 - exploded * 80, color: "#38bdf8", rw: 120, rh: 28 },
        { title: "ESP32-S3 + MPU6050 PCB", y: -50 - exploded * 30, color: "#10b981", rw: 210, rh: 38 },
        { title: "18650 CELL BUS & FRAME", y: 50 + exploded * 30, color: "#f59e0b", rw: 185, rh: 46 },
        { title: "PAYLOAD BASE & SHELL", y: 150 + exploded * 80, color: "#cbd5e1", rw: 150, rh: 32 }
      ];
      for (const p of parts) {
        const dx = Math.sin(yaw) * (28 + exploded * 42);
        const dy = Math.cos(yaw) * 8 + dragY * 35;
        ctx.strokeStyle = p.color; ctx.lineWidth = 2;
        ctx.strokeRect(cx - p.rw / 2 + dx, cy + p.y + dy - p.rh / 2, p.rw, p.rh);
        ctx.fillStyle = "rgba(15,23,42,0.75)";
        ctx.fillRect(cx - p.rw / 2 + dx, cy + p.y + dy - p.rh / 2, p.rw, p.rh);
        ctx.fillStyle = "#f8fafc"; ctx.font = "12px monospace";
        ctx.fillText(p.title, cx - p.rw / 2 + dx + 10, cy + p.y + dy + 4);
      }
    })();
  }

  try {
    const w = el.clientWidth || 900, h = el.clientHeight || 540;
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x030711);
    const cam = new THREE.PerspectiveCamera(45, w / h, 0.1, 200); cam.position.set(5.4, 3.8, 6.4);
    const ren = new THREE.WebGLRenderer({ antialias: true }); ren.setSize(w, h); el.innerHTML = ""; el.appendChild(ren.domElement);
    const controls = new OrbitControls(cam, ren.domElement); controls.enableDamping = true; controls.autoRotate = true;
    scene.add(new THREE.GridHelper(12, 24, 0x1e3a5f, 0x0b1526), new THREE.AmbientLight(0xdbeafe, 0.9));
    const dir = new THREE.DirectionalLight(0xffffff, 2.4); dir.position.set(7, 10, 6); scene.add(dir);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,0.4,32), new THREE.MeshStandardMaterial({ color: 0x38bdf8 }));
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.9,0.14,1.9), new THREE.MeshStandardMaterial({ color: 0x065f46 }));
    const batt = new THREE.Mesh(new THREE.CylinderGeometry(0.45,0.45,1.5,24), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
    batt.rotation.z = Math.PI / 2; scene.add(cap, pcb, batt);
    (function loop() {
      requestAnimationFrame(loop); exploded += (target - exploded) * 0.08;
      cap.position.y = 1.6 + exploded * 1.6; pcb.position.y = 0.4 + exploded * 0.6; batt.position.y = -0.8 - exploded * 0.9;
      controls.update(); ren.render(scene, cam);
    })();
  } catch { runCanvas3D(); }
}