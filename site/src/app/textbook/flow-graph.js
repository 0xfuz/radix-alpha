import { translate } from "../../i18n/locale.js";
import { escape } from "../../design/ui.js";
export function flowGraph(kind, nodes, frames, step, lang, narrow) {
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]), branch = kind === "programming" || kind === "indentation";
  const pts = nodes.map((_, i)=>narrow ? [
      100,
      39 + i * 76
    ] : [
      89 + i * 167,
      52
    ]);
  const w = narrow ? 246 : pts.at(-1)[0] + 89, h = narrow ? pts.at(-1)[1] + 42 : branch ? 149 : 94;
  const paths = [];
  for(let i = 0; i < nodes.length - 1; i++){
    paths.push([
      i,
      i + 1,
      kind === "indentation" && i === 0 ? "True" : ""
    ]);
  }
  if (branch) {
    paths.push([
      0,
      2,
      kind === "indentation" ? "False" : l("Empty", "فارغة")
    ]);
  }
  if (kind === "programming") paths.push([
    1,
    1,
    l("More marks", "علامات أخرى")
  ]);
  const trail = frames.slice(1, step + 1).map((f)=>f.node), active = frames[step].node;
  const arrows = paths.map(([from, to, label])=>{
    const [x, y] = pts[from], [u, v] = pts[to];
    let d, lx, ly;
    if (narrow) {
      if (to === from) {
        d = "M168 " + (y - 12) + " H218 V" + (y + 12) + " H171";
        lx = 195;
        ly = y - 16;
      } else if (to > from + 1) {
        d = "M32 " + y + " H10 V" + v + " H29";
        lx = 26;
        ly = (y + v) / 2 - 5;
      } else {
        d = "M100 " + (y + 19) + " V" + (v - 22);
        lx = 124;
        ly = (y + v) / 2 + 4;
      }
    } else if (to > from + 1) {
      d = "M" + x + " " + (y + 20) + " V119 H" + u + " V" + (v + 23);
      lx = (x + u) / 2;
      ly = 139;
    } else if (to === from) {
      d = "M" + (x - 22) + " " + (y - 20) + " V13 H" + (x + 22) + " V" + (y - 23);
      lx = x;
      ly = 10;
    } else {
      d = "M" + (x + 66) + " " + y + " H" + (u - 70);
      lx = (x + u) / 2;
      ly = y - 8;
    }
    const visited = trail.some((n, i)=>n === to && trail[i - 1] === from);
    const current = trail.at(-2) === from && active === to;
    return '<g class="flow-edge ' + (current ? "active" : visited ? "visited" : "") + '" data-edge="' + from + "-" + to + '"><path d="' + d + '" marker-end="url(#edge-' + (current ? "active" : visited ? "used" : "idle") + ')"/>' + (label ? '<text x="' + lx + '" y="' + ly + '">' + label + "</text>" : "") + "</g>";
  }).join("");
  return '<svg class="flow-graph" viewBox="0 0 ' + w + " " + h + '" role="group" aria-label="' + l("Control flow. Select a reachable step.", "مسار التنفيذ. اختر خطوة يمكن الوصول إليها.") + '"><defs>' + [
    "idle",
    "used",
    "active"
  ].map((v, i)=>'<marker id="edge-' + v + '" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7Z" fill="' + [
      "#78899c",
      "#cd976e",
      "#ff872d"
    ][i] + '"/></marker>').join("") + "</defs>" + arrows + nodes.map((n, i)=>{
    const [x, y] = pts[i], enabled = frames.some((f)=>f.node === i);
    return '<g class="flow-node ' + (active === i ? "current" : trail.includes(i) ? "visited" : "") + '" ' + (enabled ? 'role="button" tabindex="0" data-node="' + i + '"' : 'aria-disabled="true"') + ' aria-label="' + escape(translate(lang, n)) + '"><rect x="' + (x - 65) + '" y="' + (y - 19) + '" width="130" height="38" rx="5"/><text x="' + x + '" y="' + (y + 5) + '">' + escape(translate(lang, n)) + "</text></g>";
  }).join("") + "</svg>";
}
export function bindings(frame, lang) {
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]), items = Object.entries(frame.state);
  if (!items.length) return "";
  const values = [
    ...new Set(items.map(([, v])=>v))
  ];
  const y = (i)=>20 + i * 34;
  return '<div class="bindings"><strong>' + l("Names and values", "الأسماء والقيم") + '</strong><svg viewBox="0 0 292 ' + (items.length * 34 + 4) + '" role="img" aria-label="' + items.map(([name, v])=>name + " → " + v).join(", ") + '" dir="ltr"><defs><marker id="value-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path fill="#ff872d" d="M0 0 L7 3.5 L0 7Z"/></marker></defs>' + items.map(([name, v], i)=>'<text x="41" y="' + (y(i) + 4) + '">' + name + '</text><path class="binding-link" d="M79 ' + y(i) + " C130 " + y(i) + " 143 " + y(values.indexOf(v)) + " 202 " + y(values.indexOf(v)) + '" marker-end="url(#value-arrow)"/>').join("") + values.map((v, i)=>'<rect x="208" y="' + (y(i) - 14) + '" width="53" height="28" rx="4"/><text x="234" y="' + (y(i) + 4) + '">' + v + "</text>").join("") + '</svg><span class="visually-hidden">' + items.map(([k, v])=>k + " → " + v).join(", ") + "</span></div>";
}
