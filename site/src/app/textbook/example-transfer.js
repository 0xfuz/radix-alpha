const cache = new Map();
const prefix = "radix-alpha.ide.open.";
export async function transferExample(example) {
  const bytes = new TextEncoder().encode(JSON.stringify(example));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const id = Array.from(new Uint8Array(digest), (n)=>n.toString(16).padStart(2, "0")).join("");
  cache.set(id, example);
  try {
    sessionStorage.setItem(prefix + id, JSON.stringify(example));
  } catch  {}
  return "#ide/snippet/" + id;
}
export function transferredExample(id) {
  if (!/^[a-f0-9]{64}$/.test(id)) return;
  const cached = cache.get(id);
  if (cached) return cached;
  try {
    const raw = sessionStorage.getItem(prefix + id);
    if (!raw || raw.length > 24000) return;
    const e = JSON.parse(raw);
    if (![
      "python",
      "c",
      "assembly"
    ].includes(e.course) || typeof e.file !== "string" || !/^[-\w.]{1,80}$/.test(e.file) || typeof e.source !== "string" || e.source.length > 12000 || typeof e.origin !== "string" || !/^#(?:inside|academy)\/[\w/-]+$/.test(e.origin)) return;
    return e;
  } catch  {
    return;
  }
}
