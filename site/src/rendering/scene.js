import { heapBase } from "../simulation/heap.js";
export const defaultCamera = ()=>({
    angle: -0.32,
    zoom: 1
  });
const hx = (n, p = 2)=>n.toString(16).toUpperCase().padStart(p, "0");
function chips(state) {
  if (state.kind === "register") {
    return Array.from({
      length: 8
    }, (_, j)=>{
      const i = 7 - j, bits = Number(state.value >> BigInt(i * 8) & 255n);
      return {
        x: -3.65 + j % 4 * 1.89,
        y: -1.63 + Math.floor(j / 4) * 1.73,
        w: 1.62,
        d: 1.38,
        h: .36,
        label: hx(bits),
        detail: "BYTE " + i.toString().padStart(2, "0"),
        active: bits !== 0,
        id: i,
        bits
      };
    });
  }
  if (state.kind === "stack") {
    const count = Math.max(4, state.words.length);
    return Array.from({
      length: count
    }, (_, row)=>{
      const index = row - (count - state.words.length), active = index >= 0;
      return {
        x: -3.4,
        y: -1.65 + row * 3.3 / count,
        w: 6.8,
        d: 2.9 / count,
        h: active ? .32 : .10,
        label: active ? "0x" + hx(state.words[index], 8) : "—",
        detail: "0x" + hx(state.rsp + index * 8, 4),
        marker: active ? [
          index === 0 ? "RSP" : "",
          BigInt(state.rsp + index * 8) === state.rbp ? "RBP" : ""
        ].filter(Boolean).join(" · ") : "",
        id: active ? index : -1,
        active
      };
    });
  }
  return state.blocks.map((b, i)=>({
      x: -3.58 + b.start / 64 * 7.2,
      y: -1.12,
      w: b.size / 64 * 7.2 - .06,
      d: 2.24,
      h: b.owner !== null ? .42 : .16,
      label: b.owner ?? "—",
      detail: "0x" + hx(heapBase + b.start) + "  " + b.size + " B",
      id: i,
      active: b.owner !== null
    }));
}
export class Scene {
  canvas;
  ctx;
  resize;
  frame = 0;
  hitRegions = [];
  state;
  camera;
  selected;
  lanes;
  pulseStart = -Infinity;
  moving = new Set();
  select;
  constructor(canvas, state, camera, selected, lanes, select){
    this.lanes = lanes;
    this.canvas = canvas;
    this.state = state;
    this.camera = camera;
    this.selected = selected;
    this.select = select;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("canvas");
    this.ctx = ctx;
    this.resize = new ResizeObserver(()=>this.schedule());
    this.resize.observe(canvas);
    canvas.addEventListener("pointerdown", this.down);
    canvas.addEventListener("pointerup", this.up);
    canvas.addEventListener("pointermove", this.move);
    canvas.addEventListener("pointercancel", this.cancel);
    this.schedule();
  }
  drag = null;
  down = (e)=>{
    this.drag = {
      x: e.clientX,
      angle: this.camera.angle,
      moved: false
    };
    this.canvas.setPointerCapture(e.pointerId);
  };
  cancel = ()=>{
    this.drag = null;
  };
  move = (e)=>{
    if (!this.drag) return;
    const dx = e.clientX - this.drag.x;
    if (Math.abs(dx) > 3) this.drag.moved = true;
    if (this.drag.moved) {
      this.camera.angle = this.drag.angle + dx * .008;
      this.schedule();
    }
  };
  up = (e)=>{
    if (this.drag && !this.drag.moved) {
      const box = this.canvas.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      const hit = this.hitRegions.slice().reverse().find(({ points })=>{
        let inside = false;
        for(let i = 0, j = points.length - 1; i < points.length; j = i++){
          const [ax, ay] = points[i], [bx, by] = points[j];
          if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
        }
        return inside;
      });
      if (hit && hit.id >= 0) this.select(hit.id);
    }
    this.drag = null;
  };
  update(state, selected, lanes) {
    if (state !== this.state) {
      this.moving.clear();
      if (state.kind === "register") {
        for (const lane of lanes)if (lane.effect !== "idle") this.moving.add(lane.index);
      } else {
        const before = chips(this.state);
        for (const chip of chips(state)){
          const old = before.find((c)=>c.detail === chip.detail);
          if (!old || old.label !== chip.label || old.w !== chip.w || old.active !== chip.active) {
            this.moving.add(chip.id);
          }
        }
      }
      this.pulseStart = this.moving.size && !matchMedia("(prefers-reduced-motion: reduce)").matches ? performance.now() : -Infinity;
    }
    this.lanes = lanes;
    this.state = state;
    this.selected = selected;
    this.schedule();
  }
  schedule() {
    if (!this.frame) {
      this.frame = requestAnimationFrame(()=>{
        this.frame = 0;
        this.paint();
      });
    }
  }
  dispose() {
    cancelAnimationFrame(this.frame);
    this.resize.disconnect();
    this.canvas.removeEventListener("pointerdown", this.down);
    this.canvas.removeEventListener("pointerup", this.up);
    this.canvas.removeEventListener("pointermove", this.move);
    this.canvas.removeEventListener("pointercancel", this.cancel);
    this.canvas.width = this.canvas.height = 1;
  }
  paint() {
    const c = this.ctx, canvas = this.canvas, w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(2, devicePixelRatio);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.clearRect(0, 0, w, h);
    const cs = Math.cos(this.camera.angle), sn = Math.sin(this.camera.angle);
    const elapsed = performance.now() - this.pulseStart;
    const lift = elapsed < 360 ? Math.sin(Math.PI * elapsed / 360) * .14 : 0;
    if (lift > 0) this.schedule();
    const scale = Math.min(w / (Math.abs(cs) * 8.36 + Math.abs(sn) * 4.38 + .65), h / (.65 * (Math.abs(sn) * 8.36 + Math.abs(cs) * 4.38) + 1.22)) * this.camera.zoom;
    const project = ([x, y, z])=>[
        w * .5 + scale * (x * cs - y * sn),
        h * .52 + scale * ((x * sn + y * cs) * .65 - z * .86)
      ];
    const poly = (pts, fill, stroke)=>{
      c.beginPath();
      pts.forEach((v, i)=>{
        const [x, y] = project(v);
        if (i) c.lineTo(x, y);
        else c.moveTo(x, y);
      });
      c.closePath();
      c.fillStyle = fill;
      c.fill();
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = .85;
        c.stroke();
      }
    };
    const line = (a, b, color, width = 1)=>{
      c.beginPath();
      c.moveTo(...project(a));
      c.lineTo(...project(b));
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke();
    };
    const top = (x, y, z, ww, dd)=>[
        [
          x,
          y,
          z
        ],
        [
          x + ww,
          y,
          z
        ],
        [
          x + ww,
          y + dd,
          z
        ],
        [
          x,
          y + dd,
          z
        ]
      ];
    const box = (x, y, z, ww, dd, hh, colors, edge)=>{
      const base = top(x, y, z, ww, dd), cap = top(x, y, z + hh, ww, dd);
      const faces = [
        cs >= 0 ? 2 : 0,
        sn >= 0 ? 1 : 3
      ];
      for (const i of faces){
        const j = (i + 1) % 4;
        poly([
          base[i],
          base[j],
          cap[j],
          cap[i]
        ], colors[i % 2 + 1], edge);
      }
      poly(cap, colors[0], edge);
      return cap;
    };
    const label = (x, y, z, str, size, color, weight = 500)=>{
      const [a, b] = project([
        x,
        y,
        z
      ]);
      c.save();
      c.transform(cs, sn * .65, -sn, cs * .65, a, b);
      c.font = weight + " " + size * scale + "px monospace";
      c.fillStyle = color;
      c.fillText(str, 0, 0);
      c.restore();
    };
    const metal = (a, b, stops)=>{
      const [ax, ay] = project(a), [bx, by] = project(b);
      const ramp = c.createLinearGradient(ax, ay, bx, by);
      stops.forEach((color, i)=>ramp.addColorStop(i / (stops.length - 1), color));
      return ramp;
    };
    // The board edge exposes the substrate, bus layer and machined top rim.
    poly(top(-4.16, -2.17, -.62, 8.4, 4.42), "#05070bc7");
    box(-4.18, -2.19, -.46, 8.36, 4.38, .25, [
      "#464e58",
      "#222a35",
      "#101722"
    ], "#56616c");
    box(-4.16, -2.17, -.21, 8.32, 4.34, .05, [
      "#795038",
      "#8e4b27",
      "#a65826"
    ], "#ae6231");
    box(-4.14, -2.15, -.16, 8.28, 4.30, .17, [
      "#35404c",
      "#202a35",
      "#293440"
    ], "#8b959e");
    poly(top(-4.07, -2.08, .011, 8.14, 4.16), metal([
      -4,
      -2,
      .01
    ], [
      4,
      2,
      .01
    ], [
      "#2c3640",
      "#424d56",
      "#242c35"
    ]));
    for(let i = 0; i < 36; i++){
      const x = -3.7 + i * .21;
      line([
        x,
        -2.11,
        .02
      ], [
        x,
        -1.82,
        .02
      ], i % 4 === 0 ? "#af7751" : "#595e5e", 1);
      line([
        x,
        1.72,
        .02
      ], [
        x,
        2.10,
        .02
      ], i % 4 === 0 ? "#a16f4c" : "#565b5c", 1);
    }
    for (const x of [
      -3.96,
      3.96
    ]){
      for (const y of [
        -1.95,
        1.95
      ]){
        const [u, v] = project([
          x,
          y,
          .025
        ]);
        c.fillStyle = "#101214";
        c.beginPath();
        c.ellipse(u, v, scale * .085, scale * .049, 0, 0, 2 * Math.PI);
        c.fill();
        c.strokeStyle = "#afb8c1";
        c.stroke();
        line([
          x - .055,
          y + .035,
          .026
        ], [
          x + .055,
          y - .035,
          .026
        ], "#98a3ad", 1);
      }
    }
    const items = chips(this.state).sort((a, b)=>(a.x + a.w / 2) * sn + (a.y + a.d / 2) * cs - ((b.x + b.w / 2) * sn + (b.y + b.d / 2) * cs));
    this.hitRegions = [];
    for (const chip of items){
      const { x, y, w: ww, d, h: hh, active, id } = chip;
      const lane = this.lanes[id], effect = lane?.effect ?? "idle";
      const accent = effect === "modified" ? "#ff6a00" : effect === "zeroed" ? "#93cfec" : effect === "written" ? "#c3cbd4" : null;
      const baseZ = .15 + (this.moving.has(id) ? lift : 0);
      const copper = active, sel = id === this.selected;
      for(let i = 0; i < 8; i++){
        const px = x + .07 + (i + .5) * (ww - .14) / 8;
        for (const py of [
          y - .105,
          y + d - .015
        ]){
          poly(top(px, py, .07, ww * .038, .13), "#c5b5a1", "#696e72");
        }
      }
      box(x - .03, y - .025, .02, ww + .06, d + .05, .085, [
        "#1d2022",
        "#111415",
        "#242729"
      ], "#515451");
      const cap = box(x, y, baseZ, ww, d, hh, copper ? [
        "#d0793a",
        "#643013",
        "#97441d"
      ] : [
        "#71808c",
        "#25303d",
        "#394451"
      ], sel ? "#f2f5f8" : copper ? "#ff9b54" : "#87929d");
      const z = hh + baseZ + .004;
      poly(top(x + .055, y + .055, z, ww - .11, d - .11), metal([
        x,
        y,
        z
      ], [
        x + ww,
        y + d,
        z
      ], effect === "zeroed" ? [
        "#466275",
        "#283c50",
        "#314454"
      ] : copper ? [
        "#ae5723",
        "#813610",
        "#542815"
      ] : [
        "#485563",
        "#364352",
        "#29323e"
      ]), sel ? "#f5f7f9" : copper ? "#d7854b" : "#798b9d");
      if (this.state.kind === "register") {
        label(x + .13, y + .33, z + .01, "B" + String(id), .245, "#f1f2f4", 650);
        if (accent) {
          const mark = effect === "modified" ? "Δ" : effect === "zeroed" ? "↓0" : "=";
          label(x + 1.03, y + .34, z + .01, mark, .25, effect === "modified" ? "#ffdfbd" : accent, 700);
          poly(top(x + .08, y + .05, z + .01, ww - .16, .055), accent);
        }
        label(x + .13, y + .91, z + .01, chip.label, .61, "#fff9f2", 700);
        for(let i = 0; i < 8; i++){
          const set = !!((chip.bits ?? 0) & 1 << 7 - i);
          poly(top(x + .12 + i * .177, y + 1.02, z + .01, .139, .22), set ? "#ffd1a3" : "#141c27");
        }
        if (sel) {
          for (const [cx, cy, dx, dy] of [
            [
              x,
              y,
              1,
              1
            ],
            [
              x + ww,
              y,
              -1,
              1
            ],
            [
              x,
              y + d,
              1,
              -1
            ],
            [
              x + ww,
              y + d,
              -1,
              -1
            ]
          ]){
            line([
              cx,
              cy,
              z + .01
            ], [
              cx + dx * .25,
              cy,
              z + .01
            ], "#ffffff", 2);
            line([
              cx,
              cy,
              z + .01
            ], [
              cx,
              cy + dy * .22,
              z + .01
            ], "#ffffff", 2);
          }
        }
      } else {
        if (chip.marker) {
          label(x + 4.55, y + d * .63, z + .01, chip.marker, Math.min(.30, d * .48), "#fff0df", 700);
        }
        label(x + .08, y + d * .42, z + .01, chip.label, Math.min(.34, d * .43, ww / (chip.label.length * .7)), copper ? "#fff0df" : "#d4d7d4", 700);
        label(x + .08, y + d * .81, z + .01, chip.detail, Math.min(.21, d * .3, (ww - .12) / (chip.detail.length * .63)), copper ? "#ffe2c8" : "#b9bebb");
      }
      this.hitRegions.push({
        id,
        points: cap.map(project)
      });
    }
  }
}
