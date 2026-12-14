export const ranges = {
  signedness: [
    0,
    255,
    255
  ],
  handover: [
    0,
    99,
    7
  ],
  generation: [
    0,
    3,
    1
  ],
  datapath: [
    0,
    255,
    127
  ],
  paging: [
    0,
    63,
    35
  ],
  stride: [
    0,
    4,
    2
  ],
  sections: [
    1,
    6,
    4
  ],
  capacity: [
    0,
    12,
    7
  ],
  average: [
    0,
    9,
    0
  ]
};
const hex = (v)=>"0x" + v.toString(16).toUpperCase();
export function atlas(key, i, n, alt) {
  function frame(code, rows, focus = i, verdict = rows[focus][1]) {
    return {
      code,
      focus,
      verdict,
      parts: rows.map(([name, value, detail], j)=>({
          name,
          value,
          detail,
          active: j === focus
        }))
    };
  }
  if (key === "signedness") {
    const v = alt && n >= 128 ? n - 256 : n, high = n >> 7, bits = n.toString(2).padStart(8, "0");
    const status = v > 100 ? "HOT" : "OK";
    return frame([
      "mov dl, " + hex(n),
      (alt ? "movsx" : "movzx") + " eax, dl",
      "cmp eax, 100",
      "setg cl"
    ], [
      [
        "DL",
        bits[0] + " " + bits.slice(1),
        hex(n) + " · " + high + " × " + (alt ? "(−128)" : "128") + " + " + (n & 127)
      ],
      [
        "EAX",
        i ? String(v) : "—",
        i ? (v >>> 0).toString(16).padStart(8, "0").toUpperCase() : "—"
      ],
      [
        "FLAGS",
        i >= 2 ? v === 100 ? "=" : v > 100 ? ">" : "<" : "—",
        i >= 2 ? "ZF=" + Number(v === 100) + " SF=" + Number(v < 100) + " OF=0" : "—"
      ],
      [
        "CL",
        i === 3 ? status : "—",
        i === 3 ? "CL = " + Number(v > 100) : "—"
      ]
    ]);
  }
  if (key === "handover") {
    const value = n * (alt ? 3 : 2), pushed = i === 1 || i === 2;
    return frame([
      "mov edi, " + n,
      "call " + (alt ? ".triple" : ".twice"),
      "lea eax, [rdi+rdi" + (alt ? "*2" : "") + "]",
      "ret"
    ], [
      [
        "EDI",
        String(n),
        "RIP = " + [
          "0x1010",
          "0x1100",
          "0x1103",
          "0x1015"
        ][i]
      ],
      [
        "RSP",
        pushed ? "0x1FF8" : "0x2000",
        pushed ? "[1FF8] = 15 10 00 00 00 00 00 00" : "RSP = 0x2000"
      ],
      [
        "EAX",
        i >= 2 ? String(value) : "—",
        i >= 2 ? n + " × " + (alt ? 3 : 2) + " = " + value : "—"
      ],
      [
        "RET",
        i ? "0x1015" : "—",
        "0x1010 + 5 = 0x1015"
      ]
    ], i, i === 3 ? "RIP = 0x1015 · EAX = " + value : [
      "EDI = " + n,
      "RSP = 0x1FF8",
      "EAX = " + value
    ][i]);
  }
  if (key === "generation") {
    const address = hex(0x4000 + 16 * n), saved = i >= 2 && alt ? 2 : 1;
    return frame([
      "saved = reserve(A, " + n + ")",
      "release(A)",
      (alt ? "saved = " : "") + "reserve(B, " + n + ")",
      "check(saved, live)"
    ], [
      [
        "SLOT",
        address,
        "0x4000 + 16 × " + n
      ],
      [
        "REF",
        "#" + saved,
        address + " · #" + saved
      ],
      [
        "HEAP",
        i === 0 ? "A" : i === 1 ? "—" : "B",
        i === 1 ? "—" : address + " · #" + (i === 0 ? 1 : 2)
      ],
      [
        "CHECK",
        i === 3 ? alt ? "pass" : "reject" : "—",
        i === 3 ? alt ? "2 = 2" : "1 ≠ 2" : "—"
      ]
    ], [
      0,
      2,
      1,
      3
    ][i]);
  }
  if (key === "datapath") {
    const b = alt ? 255 : 1, sum = n + b, y = sum & 255, carry = +(sum > 255), overflow = +!!(~(n ^ b) & (n ^ y) & 128);
    const flags = "CF=" + carry + " OF=" + overflow + " ZF=" + Number(!y) + " SF=" + (y >> 7);
    return frame([
      "fetch(ADD AL, " + hex(b) + ")",
      "decode(AL, imm8)",
      "ALU = " + n + " + " + b,
      "AL = ALU & 255"
    ], [
      [
        "RIP",
        i ? "0x102" : "0x100",
        "04 " + b.toString(16).toUpperCase().padStart(2, "0") + " @ 0x100"
      ],
      [
        "AL",
        hex(i === 3 ? y : n),
        n + " → " + (i === 3 ? y : "…")
      ],
      [
        "ALU",
        i < 2 ? "—" : String(sum),
        i < 2 ? "—" : n + " + " + b + " = " + sum
      ],
      [
        "FLAGS",
        i === 3 ? "CF" + carry + " OF" + overflow : "—",
        i === 3 ? flags : "—"
      ]
    ], i, i === 3 ? "AL = " + hex(y) + " · " + flags : [
      "04 ib",
      "AL + imm8",
      sum + " & 255"
    ][i]);
  }
  if (key === "paging") {
    const vpn = n >> 4, offset = n & 15, pfn = [
      3,
      0,
      5,
      1
    ][vpn], ok = !alt || vpn % 2 === 0;
    const state = frame([
      "va = " + hex(n),
      "vpn, off = divmod(va, 16)",
      "pte = table[vpn]",
      (alt ? "write" : "read") + "(pte, off)"
    ], [
      [
        "VA",
        hex(n),
        "VA = " + n
      ],
      [
        "VPN",
        i ? String(vpn) : "—",
        i ? vpn + " × 16 + " + offset : "—"
      ],
      [
        "PTE",
        i >= 2 ? vpn % 2 ? "R" : "RW" : "—",
        i >= 2 ? "PFN = " + pfn : "—"
      ],
      [
        "RAM",
        i === 3 ? ok ? hex(16 * pfn + offset) : "×" : "—",
        i === 3 ? ok ? pfn + " × 16 + " + offset + " = " + (16 * pfn + offset) : "W ×" : "—"
      ]
    ]);
    state.translation = {
      lane: vpn,
      frame: pfn
    };
    return state;
  }
  if (key === "stride") {
    const k = alt ? 4 : 2, base = 0x1200, addr = base + k * n, values = [
      258,
      513,
      1027,
      4095
    ];
    const valid = n < 4;
    return frame([
      "index = " + n,
      "check(index < 4)",
      "p = base + index * " + k,
      "load_u16_le(p)"
    ].map((v, j)=>!valid && j > 1 ? "—" : v), values.map((v, j)=>[
        "[" + j + "]",
        i === 3 && j === n ? String(v) : hex(base + k * j),
        hex(base + k * j) + " · " + [
          v & 255,
          v >> 8
        ].map((b)=>b.toString(16).toUpperCase().padStart(2, "0")).join(" ")
      ]), valid ? n : 3, i === 0 ? "i = " + n : !valid ? "i ≥ 4 · ×" : i === 1 ? "i < 4 · ✓" : i === 2 ? hex(addr) : "u16 = " + values[n]);
  }
  if (key === "sections") {
    const gap = alt ? 4 : 0, offset = 8 + gap, filesz = offset + n;
    return frame([
      ".text = 8",
      "reserve_gap(" + gap + ")",
      ".rodata = " + n,
      "PT_LOAD.filesz = " + filesz
    ], [
      [
        ".text",
        "8 B",
        "0x1000 … 0x1007"
      ],
      [
        "gap",
        i ? gap + " B" : "—",
        i ? gap ? "0x1008 … 0x100B" : "0 B" : "—"
      ],
      [
        ".rodata",
        i >= 2 ? n + " B" : "—",
        i >= 2 ? hex(0x1000 + offset) + " … " + hex(0x1000 + filesz - 1) : "—"
      ],
      [
        "PT_LOAD",
        i === 3 ? filesz + " B" : "—",
        i === 3 ? "RX · 8 + " + gap + " + " + n : "—"
      ]
    ]);
  }
  if (key === "capacity") {
    const ok = alt ? n <= 7 : n < 7;
    return frame([
      "used = 5",
      "room = 12 - used",
      "accept = " + n + (alt ? " <= " : " < ") + "room",
      "emit(accept)"
    ], [
      [
        "used",
        "5",
        "05"
      ],
      [
        "room",
        i ? "7" : "—",
        i ? "12 − 5 = 7" : "—"
      ],
      [
        "need",
        String(n),
        i >= 2 ? ok ? "✓" : "×" : hex(n)
      ],
      [
        "stdout",
        i === 3 ? ok ? "KEEP" : "DROP" : "—",
        "status = 0"
      ]
    ]);
  }
  const result = n ? String(n).padStart(3, "0") : alt ? "EMPTY" : "GUARD";
  return frame([
    "samples = [0, 0, " + n + "]",
    "valid = filter(nonzero)",
    n ? "mean = sum / count" : alt ? "return EMPTY" : "guard(count)",
    "emit(result)"
  ], [
    [
      "input",
      "00 00 0" + n,
      "3 B"
    ],
    [
      "count",
      i ? String(+!!n) : "—",
      i ? "sum = " + n : "—"
    ],
    [
      "mean",
      i >= 2 && n ? String(n) : "—",
      i >= 2 ? n ? n + " / 1" : "count = 0" : "—"
    ],
    [
      "stdout",
      i === 3 ? result : "—",
      i === 3 ? "status = " + (!n && !alt ? 3 : 0) : "—"
    ]
  ]);
}
