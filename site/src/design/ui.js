const paths = {
  core: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  cpu: "M8 4V2m4 2V2m4 2V2M8 22v-2m4 2v-2m4 2v-2M4 8H2m2 4H2m2 4H2m20-8h-2m2 4h-2m2 4h-2 M5 5h14v14H5z M9 9h6v6H9z",
  stack: "m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  heap: "M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z",
  book: "M3 4h5q3 0 4 2 1-2 4-2h5v14h-5q-3 0-4 2-1-2-4-2H3z M12 6v14",
  file: "M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6m-6 4h5",
  cube: "m3 7 9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10",
  table: "M3 4h18v16H3z M3 10h18m-12 0v10",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  external: "M6 18 18 6 M7 6h11v11",
  next: "m5 5 10 7-10 7z M19 5v14",
  back: "m19 5-10 7 10 7z M5 5v14",
  play: "m7 4 13 8-13 8z",
  reset: "M3 10a9 9 0 1 1 1 7 M3 4v6h6",
  pause: "M7 5v14M17 5v14",
  focus: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  search: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  zoom: "M10 6v8m-4-4h8 M16 16l5 5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  rotate: "M4 10c2-5 14-5 16 0s-9 9-14 5 M4 16l1-5 5 2",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18",
  chip: "M4 6h16v12H4z M7 3v3m4-3v3m4-3v3M7 18v3m4-3v3m4-3v3",
  notes: "M4 4h16v16H4z M8 8h8m-8 4h8m-8 4h4",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M3 12h18 M12 3c-6 5-6 13 0 18 6-5 6-13 0-18",
  terminal: "M3 4h18v16H3z m4 5 3 3-3 3m6 0h4",
  menu: "M3 6h18M3 12h18M3 18h18",
  check: "m4 12 5 5L20 6",
  chevron: "m9 6 6 6-6 6",
  layers: "M3 7h6l2 3h10v10H3z M3 7V4h8l2 3h7v3",
  pin: "M5 4h14v16H5z M8 8h8m-8 4h8m-8 4h5"
};
export function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>';
}
export function escape(value) {
  return String(value).replace(/[&<>"']/g, (c)=>({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
}
export function button(action, caption, glyph, style = "", disabled = false) {
  return '<button type="button" data-action="' + action + '" class="btn ' + style + '" ' + (disabled ? "disabled" : "") + ">" + (glyph ? icon(glyph) : "") + escape(caption) + "</button>";
}
export function tool(action, caption, glyph, disabled = false) {
  return '<button type="button" class="tool" data-action="' + action + '" title="' + escape(caption) + '" aria-label="' + escape(caption) + '" ' + (disabled ? "disabled" : "") + ">" + icon(glyph) + "</button>";
}
export function heading(caption, glyph) {
  return "<h2>" + icon(glyph) + escape(caption) + "</h2>";
}
export const hex = (n, width = 2)=>n.toString(16).toUpperCase().padStart(width, "0");
