import { aliases, readAlias } from "../simulation/register.js";
import { heapBase } from "../simulation/heap.js";
import { lessons } from "../education/lessons.js";
import { labels, translate } from "../i18n/locale.js";
import { button, escape, heading, hex, icon, tool } from "../design/ui.js";
import { registerLanes } from "../rendering/register-view.js";
function options(items, selected) {
  return items.map((s)=>"<option " + (s === selected ? "selected" : "") + ">" + s + "</option>").join("");
}
export function table(state, lang, selected) {
  const t = (k)=>translate(lang, labels[k]);
  let headers, rows = [];
  if (state.kind === "register") {
    headers = [
      lang === "en" ? "Byte" : "البايت",
      lang === "en" ? "Bit range" : "نطاق البتات",
      "HEX",
      "BIN"
    ];
    rows = Array.from({
      length: 8
    }, (_, i)=>{
      const v = Number(state.value >> BigInt(i * 8) & 255n);
      return [
        String(i),
        String(i * 8 + 7) + "…" + String(i * 8),
        hex(v),
        v.toString(2).padStart(8, "0")
      ];
    });
  } else if (state.kind === "stack") {
    headers = [
      t("address"),
      t("contents")
    ];
    rows = state.words.map((v, i)=>[
        "0x" + hex(state.rsp + i * 8, 4),
        "0x" + hex(v, 16)
      ]);
  } else {
    headers = [
      t("address"),
      t("bytes"),
      t("owner")
    ];
    rows = state.blocks.map((b)=>[
        "0x" + hex(heapBase + b.start),
        String(b.size),
        b.owner ?? t("empty")
      ]);
  }
  if (!rows.length) return '<p class="empty">' + t("noWords") + "</p>";
  return '<div class="tablewrap"><table><thead><tr>' + headers.map((h)=>'<th scope="col">' + h + "</th>").join("") + "</tr></thead><tbody>" + rows.map((r, i)=>'<tr class="' + (i === selected ? "selected" : "") + '">' + r.map((v, j)=>"<td>" + (j === 0 ? '<button class="cell" data-action="select" data-index="' + i + '" aria-label="' + t("select") + " " + escape(v) + '">' + escape(v) + "</button>" : "<bdi>" + escape(v) + "</bdi>") + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
}
const effects = {
  idle: [
    "Untouched",
    "دون كتابة"
  ],
  written: [
    "Written, same value",
    "كُتب بالقيمة نفسها"
  ],
  modified: [
    "Modified",
    "معدّل"
  ],
  zeroed: [
    "Cleared to zero",
    "صُفّر"
  ]
};
function laneStrip(b) {
  const tr = (p)=>translate(b.lang, p);
  const lanes = registerLanes(b.line, b.alias).reverse();
  const symbol = {
    idle: "·",
    modified: "Δ",
    zeroed: "↓0",
    written: "="
  };
  const domain = aliases[b.alias];
  const selected = lanes.find((l)=>l.index === b.selected);
  const action = b.line.lastCommand;
  let instruction = "";
  if (action?.lab === "register") {
    const a = action.action;
    instruction = a.op === "BYTE" ? "B" + a.byte : a.op === "BIT" ? "bit " + a.bit : a.op + " " + a.alias;
  }
  return '<div class="lane-strip"><div class="lane-title"><strong>' + tr([
    "Byte lanes",
    "مسارات البايت"
  ]) + '</strong><span dir="ltr">' + b.alias + " [" + (domain.shift + domain.width - 1) + ":" + domain.shift + ']</span></div><div class="lanes" dir="ltr">' + lanes.map((l)=>{
    const name = tr([
      "Byte",
      "بايت"
    ]) + " " + l.index + ", 0x" + hex(l.value) + ", " + tr(effects[l.effect]) + (l.inAlias ? ", " + b.alias : "");
    return '<button data-action="lane" data-index="' + l.index + '" data-effect="' + l.effect + '" data-alias="' + l.inAlias + '" aria-pressed="' + (l.index === b.selected) + '" aria-label="' + name + '" title="' + name + '"><small>B' + l.index + "</small><strong>" + hex(l.value) + "</strong><i>" + symbol[l.effect] + "</i></button>";
  }).join("") + '</div><div class="byte-detail"><span>' + tr([
    "Selected",
    "المحدد"
  ]) + " <bdi>B" + selected.index + " · " + selected.value.toString(2).padStart(8, "0") + "</bdi></span>" + (selected.effect !== "idle" && selected.previous !== undefined ? "<span>" + tr([
    "Byte change",
    "تغيّر البايت"
  ]) + ' <bdi dir="ltr">0x' + hex(selected.previous) + " → 0x" + hex(selected.value) + "</bdi></span>" : "") + (instruction ? "<span>" + tr([
    "Last write",
    "آخر كتابة"
  ]) + " <bdi>" + instruction + "</bdi></span>" : "") + '</div><div class="effect-key"><span>Δ ' + tr(effects.modified) + "</span><span>↓0 " + tr(effects.zeroed) + "</span><span>= " + tr(effects.written) + "</span></div></div>";
}
function inspector(b) {
  const s = b.line.state, t = (k)=>translate(b.lang, labels[k]);
  const row = (key, val)=>'<div class="data-row"><span>' + key + '</span><code dir="ltr">' + escape(val) + "</code></div>";
  if (s.kind !== "register") {
    let item = "";
    if (s.kind === "stack") {
      const word = s.words[b.selected];
      item = row("RSP", "0x" + hex(s.rsp, 4)) + row("RBP", "0x" + hex(s.rbp, 4)) + row("RIP", "0x" + hex(s.rip, 6)) + row("RAX", "0x" + hex(s.rax, 16));
      if (word !== undefined) {
        item += row(t("address"), "0x" + hex(s.rsp + b.selected * 8, 4)) + row(t("contents"), "0x" + hex(word, 16)) + row(translate(b.lang, [
          "Bytes from low address to high",
          "البايتات من العنوان الأدنى إلى الأعلى"
        ]), Array.from({
          length: 8
        }, (_, i)=>hex(Number(word >> BigInt(i * 8) & 255n))).join(" "));
      }
    } else {
      const block = s.blocks[b.selected] ?? s.blocks[0];
      item = row(t("address"), "0x" + hex(heapBase + block.start, 4)) + row(translate(b.lang, [
        "Last byte address",
        "عنوان آخر بايت"
      ]), "0x" + hex(heapBase + block.start + block.size - 1, 4)) + row(t("size"), String(block.size)) + row(t("owner"), block.owner ?? t("empty"));
    }
    return '<section class="panel"><header>' + heading(t("inspect"), "chip") + '</header><div class="pad">' + item + "</div></section>";
  }
  const value = readAlias(s.value, b.alias), width = aliases[b.alias].width, byte = Number(s.value >> BigInt(b.selected * 8) & 255n);
  const flags = Object.entries(s.flags).map(([k, v])=>'<span class="flag ' + (v ? "set" : "") + '">' + k + " <b>" + Number(v) + "</b></span>").join("");
  return '<section class="panel"><header>' + heading(t("registerInspect"), "chip") + '<code class="micro" dir="ltr">' + b.alias + '</code></header><div class="pad">' + row(t("unsigned"), String(value)) + row(t("signed"), String(BigInt.asIntN(width, value))) + row(t("memory"), Array.from({
    length: width / 8
  }, (_, i)=>hex(value >> BigInt(8 * i) & 255n)).join(" ")) + '<div class="flagrow"><span>' + t("flags") + '</span><div dir="ltr">' + flags + "</div></div>" + '<div class="bithead"><label for="byte">' + t("selected") + '</label><select id="byte">' + options(Array.from({
    length: 8
  }, (_, i)=>String(i)), String(b.selected)) + "</select></div>" + '<div class="bitrow" dir="ltr">' + Array.from({
    length: 8
  }, (_, i)=>{
    const bit = 7 - i, v = byte >> bit & 1;
    return '<button data-action="bit" data-index="' + (b.selected * 8 + bit) + '" aria-label="Bit ' + (b.selected * 8 + bit) + " = " + v + '" aria-pressed="' + !!v + '" ' + (b.mode === "guided" ? "disabled" : "") + "><small>" + String(b.selected * 8 + bit) + "</small><b>" + v + "</b></button>";
  }).join("") + "</div>" + (b.mode === "free" ? '<form id="byte-form" class="inline-form"><label>' + t("value") + '<input name="byteValue" required maxlength="10" dir="ltr" value="0x' + hex(byte) + '"></label><button class="btn">' + t("write") + "</button></form>" : '<p class="hint">' + t("manualOnly") + "</p>") + "</div></section>";
}
export function operations(b) {
  const t = (k)=>translate(b.lang, labels[k]);
  const ops = b.lab === "register" ? [
    "MOV",
    "ADD"
  ] : b.lab === "stack" ? [
    "CALL",
    "SAVE_RBP",
    "FRAME",
    "RESTORE_RBP",
    "RET",
    "PUSH",
    "POP"
  ] : [
    "ALLOC",
    "FREE"
  ];
  const stackLabels = {
    CALL: "CALL 0x401100",
    SAVE_RBP: "PUSH RBP",
    FRAME: "MOV RBP, RSP",
    RESTORE_RBP: "POP RBP",
    RET: "RET",
    PUSH: "PUSH imm32",
    POP: "POP RAX"
  };
  const choices = ops.map((op)=>'<option value="' + op + '">' + (b.lab === "stack" ? stackLabels[op] : op) + "</option>").join("");
  return '<form id="op-form" class="op-form"><label>' + t("operation") + '<select name="op">' + choices + "</select></label>" + (b.lab === "register" ? "<label>" + t("alias") + '<select name="alias">' + options(Object.keys(aliases), b.alias) + "</select></label>" : "") + (b.lab === "heap" ? "<label>" + t("owner") + '<input name="owner" value="A" required maxlength="12" dir="ltr"></label><label data-if="ALLOC">' + t("size") + '<input name="size" type="number" value="8" min="1" max="64"></label>' : "<label " + (b.lab === "stack" ? 'data-if="PUSH" hidden' : "") + ">" + t("value") + '<input name="value" value="0x01" maxlength="66" dir="ltr"></label>') + '<button class="btn primary">' + icon("play") + t("apply") + "</button></form>";
}
export function workbench(b) {
  const t = (k)=>translate(b.lang, labels[k]), l = lessons[b.lab], tr = (p)=>translate(b.lang, p);
  const guided = b.mode === "guided", n = b.line.position, last = guided && n >= l.steps.length;
  const sceneName = b.lab === "register" ? "RAX" : b.lab === "stack" ? "RSP" : "POOL";
  const sceneTitle = b.lab === "register" ? tr([
    "Accumulator",
    "سجل المجمّع"
  ]) : b.lab === "stack" ? tr([
    "Stack frame",
    "إطار المكدس"
  ]) : tr([
    "Allocation pool",
    "حوض التخصيص"
  ]);
  const state = b.line.state;
  const readout = state.kind === "register" ? "0x" + hex(state.value, 16) : state.kind === "stack" ? "0x" + hex(state.rsp, 4) : String(state.blocks.filter((x)=>x.owner !== null).reduce((v, x)=>v + x.size, 0)) + " / 64 B";
  const steps = l.steps.map((s, i)=>'<li class="' + (i === n ? "current" : i < n ? "done" : "") + '"><span class="stepnum">' + (i < n ? icon("check") : String(i + 1).padStart(2, "0")) + '</span><code dir="ltr">' + escape(s.text) + "</code>" + (i === n ? '<i aria-label="' + t("next") + '"></i>' : "") + "</li>").join("");
  return '<div class="hero"><div><div class="eyebrow"><i></i>' + t("simulations") + " <span>/</span> " + (b.lab === "heap" ? "MEMORY" : "X86-64") + "</div><h1>" + tr(l.title) + "</h1><p>" + tr(l.intro) + "</p></div></div>" + '<div class="readout statebar"><div><span class="eyebrow">' + sceneName + " / " + t("live") + '</span><code dir="ltr">' + readout + "</code></div>" + (state.kind === "register" ? '<div class="alias-read"><label for="alias">' + t("alias") + '</label><select id="alias" dir="ltr">' + options(Object.keys(aliases), b.alias) + "</select>" + (b.alias === "RAX" ? "" : '<output dir="ltr">0x' + hex(readAlias(state.value, b.alias), aliases[b.alias].width / 4) + "</output>") + "</div>" : "") + "</div>" + '<div class="workgrid"><div class="maincol"><section class="panel viewpanel"><header>' + heading(t("view"), "cube") + '<div class="seg" role="group" aria-label="' + t("view") + '"><button data-action="spatial" aria-pressed="' + b.spatial + '">' + icon("cube") + t("spatial") + '</button><button data-action="table" aria-pressed="' + !b.spatial + '">' + icon("table") + t("table") + "</button></div></header>" + (b.spatial ? '<div class="stage"><div class="stage-meta"><b>' + sceneName + "</b><span>/</span>" + sceneTitle + '</div><canvas dir="ltr" aria-label="' + t("sketch") + '"></canvas><div class="camera">' + tool("orbit", t("orbit"), "rotate") + tool("zoom", t("zoom"), "zoom") + tool("camera", t("home"), "focus") + '</div><span class="axis">' + t("sketch") + "</span></div>" : '<div class="tablestage">' + table(state, b.lang, b.selected) + "</div>") + '<div class="legend"><span><i class="swatch copper"></i>' + t(b.lab === "register" ? "on" : "occupied") + '</span><span><i class="swatch"></i>' + t(b.lab === "register" ? "off" : "empty") + '</span><code dir="ltr">' + (b.lab === "register" ? "8 × 8 BIT" : b.lab === "stack" ? "QWORD" : "64 BYTE") + "</code></div>" + (b.lab === "register" ? laneStrip(b) : "") + "</section>" + inspector(b) + "</div>" + '<aside class="sidecol"><section class="panel sequence"><header>' + heading(t("sequence"), "code") + '</header><div class="pad"><label class="sr" for="mode">' + t("mode") + '</label><select id="mode"><option value="guided" ' + (guided ? "selected" : "") + ">" + t("scenario") + '</option><option value="free" ' + (!guided ? "selected" : "") + ">" + t("free") + "</option></select>" + (guided ? "<h3>" + tr(l.name) + '</h3><div class="progressline"><span>' + tr([
    "Sequence progress",
    "تقدم التسلسل"
  ]) + '</span><code dir="ltr">' + n + " / " + l.steps.length + '</code></div><div class="progressbars">' + l.steps.map((_, i)=>'<i class="' + (i < n ? "filled" : "") + '"></i>').join("") + '</div><ol class="steps">' + steps + "</ol>" : operations(b)) + '<div class="transport">' + tool("back", t("back"), "back", !n || b.playing) + (last ? button("verify", t(b.verified ? "completed" : "validate"), b.verified ? "check" : "focus", "primary") : button("step", t("step"), "next", "primary", b.playing || !guided && !b.line.canRedo)) + tool("reset", t("reset"), "reset") + "</div>" + (guided ? button("play", t(b.playing ? "pause" : "run"), b.playing ? "pause" : "play", "run", last) : "") + '</div></section><section class="panel notes"><header>' + heading(t("note"), "notes") + '</header><div class="pad"><div class="eyebrow">' + t("objective") + "</div><p>" + tr(l.objective) + '</p><button class="linkbtn" data-action="manual">' + t("guide") + icon("arrow") + "</button></div></section></aside></div>";
}
