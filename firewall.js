const BLOCK_RULES = [
  /<\s*script/i, /<\/\s*script/i, /javascript\s*:/i, /vbscript\s*:/i,
  /on\w+\s*=/i, /<\s*iframe/i, /<\s*object/i, /<\s*embed/i,
  /document\.(cookie|domain|write)/i, /localStorage|sessionStorage/i,
  /union\s+select/i, /drop\s+table/i, /insert\s+into/i, /--/
];
const RATE_KEY = "srdo_fw_rate_v3";
const LOG_KEY = "srdo_fw_alerts_v3";

export function sanitizeText(val = "") {
  return String(val)
    .replace(/[&<>"'`/]/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;", "`": "&#96;", "/": "&#47;"
    }[ch]))
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
}

export function inspectPayload(text = "") {
  const s = String(text);
  if (s.length > 2500) {
    recordAlert("Blocked oversized payload");
    return { allowed: false, reason: "Payload exceeded maximum allowed length." };
  }
  if (BLOCK_RULES.some((rx) => rx.test(s))) {
    recordAlert("Blocked injection/XSS attempt");
    return { allowed: false, reason: "Malicious payload blocked by SRDO Firewall." };
  }
  return { allowed: true };
}

export function checkRateLimit(cooldownMs = 20000) {
  const now = Date.now();
  const last = Number(localStorage.getItem(RATE_KEY) || "0");
  if (now - last < cooldownMs) {
    const sec = Math.ceil((cooldownMs - (now - last)) / 1000);
    return { allowed: false, reason: `Rate limit active: retry in ${sec}s.` };
  }
  localStorage.setItem(RATE_KEY, String(now));
  return { allowed: true };
}

export function recordAlert(reason) {
  try {
    const logs = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    logs.unshift({ reason: sanitizeText(reason), time: new Date().toISOString() });
    localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(0, 150)));
  } catch {}
}

export function getFirewallLogs() {
  try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); }
  catch { return []; }
}