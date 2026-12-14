const prefix = "radix-alpha.progress.";
const keys = [
  "register",
  "stack",
  "heap",
  "capture"
];
export class Progress {
  marks = new Set();
  available = true;
  constructor(extra = []){
    this.restore([
      ...keys,
      ...extra
    ]);
    try {
      // Read the original consolidated format for existing installations.
      const legacy = JSON.parse(localStorage.getItem(prefix + "v1") ?? "[]");
      if (Array.isArray(legacy)) {
        for (const k of keys)if (legacy.includes(k)) this.marks.add(k);
      }
    } catch  {}
  }
  restore(ids) {
    try {
      for (const id of ids)if (localStorage.getItem(prefix + id) === "1") this.marks.add(id);
    } catch  {}
  }
  mark(m) {
    this.marks.add(m);
    try {
      localStorage.setItem(prefix + m, "1");
      this.available = true;
    } catch  {
      this.available = false;
    }
  }
}
