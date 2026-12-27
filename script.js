import { sanitizeText, inspectPayload, checkRateLimit, recordAlert } from "./firewall.js";
const KEY = "srdo_messages_v1";
const form = document.getElementById("msgForm");
const photoInput = document.getElementById("msgPhoto");

function readPhoto(file) {
  return new Promise((resolve) => {
    if (!file) return resolve("");
    if (!/^image\/(png|jpeg|jpg|webp)$/i.test(file.type) || file.size > 900000) return resolve("");
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const trap = document.getElementById("websiteTrap")?.value || "";
    if (trap.trim() !== "") { recordAlert("Honeypot bot triggered"); alert("Request rejected."); return; }
    const name = document.getElementById("senderName").value;
    const title = document.getElementById("ideaTitle").value;
    const body = document.getElementById("msgText").value;
    const chk = inspectPayload(`${name} ${title} ${body}`);
    if (!chk.allowed) { alert(chk.reason); return; }
    const rate = checkRateLimit(20000);
    if (!rate.allowed) { alert(rate.reason); return; }
    const image = await readPhoto(photoInput?.files?.[0]);
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    list.unshift({
      name: sanitizeText(name).slice(0, 60),
      title: sanitizeText(title).slice(0, 120),
      body: sanitizeText(body).slice(0, 1500),
      image,
      time: new Date().toISOString()
    });
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, 200)));
    form.reset();
    alert("Transmission logged securely.");
  });
}