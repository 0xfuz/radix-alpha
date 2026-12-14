import { atlas, ranges } from "./atlas.js";
const hex = (n)=>"0x" + n.toString(16).toUpperCase();
export const limits = {
  ...ranges,
  image: [
    1,
    7,
    3
  ],
  permissions: [
    0,
    2,
    1
  ],
  mutations: [
    0,
    6,
    4
  ]
};
export function sceneState(id, step, n, alternate) {
  const [min, max] = limits[id];
  if (!Number.isInteger(step) || step < 0 || step > 3 || !Number.isInteger(n) || n < min || n > max) throw RangeError("scene");
  if (id !== "image" && id !== "mutations" && id !== "permissions") {
    return atlas(id, step, n, alternate);
  }
  if (id === "image") {
    const base = alternate ? 0x600000 : 0x400000;
    const data = base + 0x2000;
    const bytes = Array.from({
      length: 8
    }, (_, offset)=>{
      const part = offset < n ? 2 : 3;
      const value = step < part ? "—" : part === 3 ? "00" : (0x41 + offset).toString(16);
      return {
        part,
        value,
        address: hex(data + offset)
      };
    });
    return {
      bytes,
      code: [
        "read(ELF64, phdr)",
        "map(RX, offset=0x1000)",
        "copy(RW, filesz=" + n + ")",
        "zero(RW + " + n + ", " + (8 - n) + ")"
      ],
      parts: [
        {
          name: "ELF64",
          value: "2 × PT_LOAD",
          detail: "e_phnum = 2",
          active: true
        },
        {
          name: "RX",
          value: hex(base + 0x1000),
          detail: "0x1000 → " + hex(base + 0x1000) + " · 4 B",
          active: step >= 1
        },
        {
          name: "RW",
          value: n + " B",
          detail: hex(data) + " … " + hex(data + n - 1) + " · " + n + " B",
          active: step >= 2
        },
        {
          name: "00",
          value: 8 - n + " B",
          detail: hex(data + n) + " … " + hex(data + 7) + " · " + (8 - n) + " B",
          active: step >= 3
        }
      ],
      focus: step,
      verdict: step < 3 ? "RW · p_memsz = 8" : n + " + " + (8 - n) + " = 8 B"
    };
  }
  if (id === "permissions") {
    const perms = [
      "R-X",
      alternate || step < 2 ? "RW-" : "R--",
      "RW-"
    ];
    const names = [
      ".text",
      "RELRO",
      "stack"
    ];
    const request = [
      "R",
      "W",
      "X"
    ][n];
    const focus = [
      0,
      1,
      1,
      2
    ][step];
    return {
      code: [
        "map(pages)",
        "relocate(slot)",
        alternate ? "keep_writable(slot)" : "seal_read_only(slot)",
        "check(stack, " + request + ")"
      ],
      parts: names.map((name, i)=>({
          name,
          value: perms[i],
          detail: request + " ∈ " + perms[i] + " → " + (perms[i].includes(request) ? "✓" : "×"),
          active: focus === i
        })),
      focus,
      verdict: request + " · " + names[focus] + " → " + (perms[focus].includes(request) ? "✓" : "×")
    };
  }
  // Synthetic assertion harness. Neither branch performs a memory access.
  const count = step === 0 ? 3 : n, excess = count > 3, guard = alternate && excess;
  const result = step < 2 ? "pending" : guard ? "reject" : excess ? "assert" : "pass";
  return {
    code: [
      "seed = [3, 8, 9, 7]",
      "seed[0] = " + n,
      alternate ? "if seed[0] > 3: reject" : "assert seed[0] <= 3",
      "replay(seed)"
    ],
    parts: [
      "seed",
      "mutate",
      "classify",
      "replay"
    ].map((name, i)=>({
        name,
        active: i <= step,
        value: i > step ? "—" : i === 0 ? "03" : i === 1 ? "0" + n : result,
        detail: i > step ? "—" : i === 0 ? "03 08 09 07" : i === 1 ? "0" + n + " 08 09 07" : count + " ≤ 3 → " + (excess ? "×" : "✓")
      })),
    focus: step,
    verdict: result
  };
}
