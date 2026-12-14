// Hash navigation fires after the browser selects the new entry. Associate
// the outgoing view with the key it had at render time, even for repeated URLs.
const positions = new Map();
let current = "", pending, previousHash = "";
if (typeof history !== "undefined" && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
function panels() {
  return Array.from(document.querySelectorAll("main details"));
}
export function beginNavigation() {
  if (current) {
    const scene = document.querySelector(".foundation-model");
    positions.set(current, {
      y: window.scrollY,
      rail: document.querySelector(".tutorial-map .chapters")?.scrollTop,
      open: panels().map((x)=>x.open),
      model: scene ? {
        angle: scene.dataset.angle ? Number(scene.dataset.angle) : undefined,
        flat: scene.dataset.flat === "true",
        amount: scene.dataset.amount === undefined ? undefined : Number(scene.dataset.amount),
        index: Number(scene.dataset.index) || 0,
        alternate: scene.dataset.alternate === "true"
      } : undefined
    });
    if (positions.size > 100) positions.delete(positions.keys().next().value);
  }
  const fresh = !history.state?.radixPage;
  current = history.state?.radixPage ?? crypto.randomUUID();
  if (fresh) {
    history.replaceState({
      ...history.state,
      radixPage: current,
      from: previousHash
    }, "");
  }
  previousHash = location.hash;
  pending = positions.get(current);
}
export function savedFrame() {
  return pending?.model;
}
export function restorePosition() {
  const pos = pending;
  pending = undefined;
  if (pos?.open.length) {
    panels().forEach((d, i)=>{
      if (i < pos.open.length) d.open = pos.open[i];
    });
  }
  const rail = document.querySelector(".tutorial-map .chapters");
  if (rail && pos?.rail !== undefined) rail.scrollTop = pos.rail;
  const target = new URLSearchParams(location.hash.split("?")[1]).get("view");
  if (!pos && target === "pair") {
    const pair = document.querySelector(".field-project");
    if (pair) {
      pair.scrollIntoView();
      return;
    }
  }
  if (!pos && target && [
    "daybreak",
    "beacon",
    "margin",
    "tide",
    "frost"
  ].includes(target)) {
    const study = document.getElementById("study-" + target);
    if (study) {
      study.scrollIntoView();
      return;
    }
  }
  if (!pos && (target === "trace" || target === "octet" || target === "program")) {
    const model = document.querySelector(target === "trace" ? ".book-experiment" : target === "octet" ? ".reader-bits" : "#field-program");
    if (model) {
      model.scrollIntoView({
        block: target === "octet" ? "center" : "start"
      });
      return;
    }
  }
  if (!pos && (target === "model" || target === "project")) {
    const scene = document.querySelector(".asm-study#" + target + ", .foundation-grid #" + target + ", .pulse #" + target + ", .flow-study #" + target);
    if (scene) {
      scene.scrollIntoView({
        block: "start"
      });
      return;
    }
  }
  window.scrollTo({
    top: pos?.y ?? 0,
    behavior: "instant"
  });
}
