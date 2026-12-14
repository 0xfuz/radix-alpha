import { initialRegister, registerStep } from "./register.js";
// Only these closed teaching sequences are modeled. No source parsing or execution.
export const ranges = {
  lanes: [
    0,
    255,
    60
  ],
  clear: [
    0,
    255,
    42
  ],
  add: [
    0,
    255,
    127
  ],
  sub: [
    0,
    255,
    0
  ],
  mask: [
    0,
    255,
    173
  ],
  fields: [
    0,
    15,
    9
  ],
  branch: [
    0,
    9,
    3
  ],
  signed: [
    0,
    255,
    255
  ],
  sum: [
    0,
    5,
    3
  ],
  load: [
    0,
    3,
    2
  ],
  extent: [
    0,
    6,
    4
  ],
  stack: [
    0,
    255,
    81
  ],
  call: [
    0,
    30,
    6
  ],
  saved: [
    0,
    20,
    8
  ],
  scale: [
    0,
    100,
    5
  ],
  elf: [
    0,
    1024,
    42
  ],
  interface: [
    0,
    9,
    3
  ]
};
const octets = (n, count)=>Array.from({
    length: count
  }, (_, i)=>Number(n >> BigInt(i * 8) & 255n));
const hex = (x)=>"0x" + x.toString(16).toUpperCase();
const cell = (name, values, hot = [], first)=>({
    name,
    values,
    hot,
    first
  });
const all = (n)=>Array.from({
    length: n
  }, (_, i)=>i);
const word = (n)=>octets(BigInt(n), 4);
function subtract(left, right, width) {
  const raw = BigInt(left - right), sign = 1n << BigInt(width - 1), result = BigInt.asUintN(width, raw);
  return {
    CF: left < right,
    ZF: result === 0n,
    SF: !!(result & sign),
    OF: !!((BigInt(left) ^ BigInt(right)) & (BigInt(left) ^ result) & sign)
  };
}
export function traceAssembly(id, n) {
  if (!Object.hasOwn(ranges, id)) throw RangeError("routine");
  const [min, max] = ranges[id];
  if (!Number.isInteger(n) || n < min || n > max) throw RangeError("input");
  const lines = [
    ".intel_syntax noprefix",
    ".text",
    ".globl radix",
    "radix:"
  ];
  const code = (s)=>lines.push("    " + s) - 1;
  const label = (s)=>lines.push(s + ":");
  const steps = [];
  let reg = initialRegister(), flags = {}, rsp;
  const frame = (line, note, banks, flow, result)=>{
    steps.push({
      line,
      note,
      banks,
      flags,
      flow,
      rsp,
      result
    });
  };
  const emit = (s, note, banks, flow)=>frame(code(s), note, banks, flow);
  const rax = (v, hot = [])=>cell("RAX", octets(v, 8), hot);
  const eax = (v)=>rax(BigInt(v), all(8));
  const finish = (v)=>{
    if (rsp !== undefined) rsp += 8;
    frame(code("ret"), "finish", [
      rax(BigInt(v))
    ], "EAX → " + v, v);
  };
  const literal = (v)=>{
    reg = registerStep(reg, {
      op: "MOV",
      alias: "EAX",
      value: BigInt(v)
    });
    emit("mov eax, " + v, "literal", [
      eax(v)
    ], v + " → EAX");
  };
  switch(id){
    case "lanes":
    case "clear":
      {
        reg = registerStep(reg, {
          op: "MOV",
          alias: "RAX",
          value: 0x1122334455667788n
        });
        emit("mov rax, 0x1122334455667788", "fill", [
          rax(reg.value, all(8))
        ], "imm64 → RAX");
        const alias = id === "clear" ? "EAX" : "AH";
        reg = registerStep(reg, {
          op: "MOV",
          alias,
          value: BigInt(n)
        });
        emit("mov " + alias.toLowerCase() + ", " + n, id, [
          rax(reg.value, id === "clear" ? all(8) : [
            1
          ])
        ], n + " → " + alias);
        if (id === "lanes") {
          const low = Number(reg.value & 65535n);
          emit("movzx eax, ax", "extend", [
            eax(low)
          ], "AX → EAX");
          finish(low);
        } else finish(n);
        break;
      }
    case "add":
    case "sub":
      {
        literal(n);
        const result = n + (id === "add" ? 1 : -1) & 255;
        flags = id === "add" ? registerStep(reg, {
          op: "ADD",
          alias: "AL",
          value: 1n
        }).flags : subtract(n, 1, 8);
        emit(id + " al, 1", id, [
          rax(BigInt(result), [
            0
          ])
        ], n + (id === "add" ? " + " : " − ") + "1 → AL = " + result);
        finish(result);
        break;
      }
    case "mask":
    case "fields":
      {
        literal(n);
        const v = id === "mask" ? n & 15 : n | 160;
        flags = {
          CF: false,
          OF: false,
          ZF: v === 0,
          SF: !!(v & 128)
        };
        emit(id === "mask" ? "and al, 0x0f" : "or al, 0xa0", id, [
          rax(BigInt(v), [
            0
          ])
        ], hex(n) + (id === "mask" ? " AND 0F" : " OR A0") + " → " + hex(v));
        finish(v);
        break;
      }
    case "branch":
    case "signed":
      {
        literal(n);
        const signed = id === "signed", limit = signed ? 0 : 4;
        flags = subtract(n, limit, 8);
        const taken = signed ? flags.SF !== flags.OF : !!flags.CF;
        const view = [
          rax(BigInt(n))
        ];
        emit("cmp al, " + limit, "compare", view, "AL − " + limit + " → FLAGS");
        emit((signed ? "jl" : "jb") + " .low", signed ? "jl" : "jb", view, (signed ? "SF ≠ OF" : "CF = 1") + (taken ? " → .low" : " → +1 line"));
        const upper = code("mov eax, 0"), jump = code("jmp .done");
        label(".low");
        const lower = code("mov eax, 1");
        label(".done");
        if (taken) frame(lower, "yes", [
          eax(1)
        ], ".low → 1");
        else {
          frame(upper, "no", [
            eax(0)
          ], "EAX ← 0");
          frame(jump, "skip", [
            rax(0n)
          ], "→ .done");
        }
        finish(Number(taken));
        break;
      }
    case "sum":
      {
        literal(0);
        let total = 0;
        const pair = (i)=>[
            rax(BigInt(total)),
            cell("ECX", word(i))
          ];
        emit("mov ecx, " + n, "count", pair(n), "ECX ← " + n);
        flags = {
          CF: false,
          OF: false,
          ZF: n === 0,
          SF: false
        };
        emit("test ecx, ecx", "test", pair(n), "ZF ← " + Number(!n));
        emit("jz .done", "empty", pair(n), n ? "→ .again" : "→ .done");
        label(".again");
        const a = code("add eax, ecx"), b = code("sub ecx, 1"), j = code("jnz .again");
        for(let i = n; i > 0; i--){
          total += i;
          flags = {
            CF: false,
            OF: false,
            SF: false,
            ZF: false
          };
          frame(a, "accumulate", [
            eax(total),
            cell("ECX", word(i))
          ], "EAX ← " + total);
          flags = subtract(i, 1, 32);
          frame(b, "decrement", pair(i - 1), "ECX ← " + (i - 1));
          frame(j, "again", pair(i - 1), i === 1 ? "→ .done" : "→ .again");
        }
        label(".done");
        finish(total);
        break;
      }
    case "extent":
    case "load":
      {
        // Reserve local storage explicitly with a push.
        rsp = 0x2008;
        const data = [
          2,
          5,
          8,
          13,
          0,
          0,
          0,
          0
        ];
        const mem = (hot = [])=>cell("[RSP]", data, hot, 0x2000);
        rsp -= 8;
        emit("push 0x0d080502", "pack", [
          mem(all(8))
        ], "RSP − 8 → 0x2000");
        const idx = cell("ECX", word(n), all(4));
        emit("mov ecx, " + n, "index", [
          idx,
          mem()
        ], "ECX ← " + n);
        let v = data[n];
        if (id === "extent") {
          flags = subtract(n, 4, 32);
          emit("cmp ecx, 4", "bound", [
            idx,
            mem()
          ], "ECX − 4 → FLAGS");
          emit("jae .outside", "reject", [
            idx,
            mem()
          ], n >= 4 ? "→ .outside" : "→ MOVZX");
          const read = code("movzx eax, BYTE PTR [rsp+rcx]"), done = code("jmp .release");
          label(".outside");
          const invalid = code("mov eax, 256");
          label(".release");
          if (n >= 4) {
            v = 256;
            frame(invalid, "sentinel", [
              eax(v),
              mem()
            ], "EAX ← 256");
          } else {
            frame(read, "load", [
              eax(v),
              mem([
                n
              ])
            ], hex(0x2000 + n) + " → " + v);
            frame(done, "skip", [
              rax(BigInt(v)),
              mem()
            ], "→ .release");
          }
        } else {
          emit("lea rdx, [rsp+rcx]", "address", [
            cell("RDX", octets(BigInt(rsp + n), 8), all(8)),
            mem([
              n
            ])
          ], "RDX ← " + hex(rsp + n));
          emit("movzx eax, BYTE PTR [rdx]", "load", [
            eax(v),
            mem([
              n
            ])
          ], hex(rsp + n) + " → " + v);
        }
        rsp += 8;
        emit("pop rdx", "release", [
          rax(BigInt(v))
        ], "RSP + 8 → 0x2008");
        finish(v);
        break;
      }
    case "stack":
    case "saved":
      {
        const keep = id === "saved", initial = keep ? 0x55 : n;
        rsp = 0x2008;
        const saved = ()=>cell("[RSP]", octets(BigInt(initial), 8), all(8), 0x2000);
        if (!keep) literal(n);
        rsp -= 8;
        emit(keep ? "push rbx" : "push rax", keep ? "save" : "push", [
          saved()
        ], (keep ? "RBX" : "RAX") + " → [0x2000]");
        if (keep) {
          emit("mov ebx, " + n, "scratch", [
            cell("RBX", octets(BigInt(n), 8), all(8)),
            saved()
          ], n + " → EBX");
          emit("mov eax, ebx", "copy", [
            eax(n),
            saved()
          ], "EBX → EAX");
        } else {
          emit("mov eax, 0", "literal", [
            eax(0),
            {
              ...saved(),
              hot: []
            }
          ], "0 → EAX");
        }
        rsp += 8;
        emit(keep ? "pop rbx" : "pop rax", keep ? "restore" : "pop", [
          cell(keep ? "RBX" : "RAX", octets(BigInt(initial), 8), all(8))
        ], "[0x2000] → " + (keep ? "RBX" : "RAX"));
        finish(n);
        break;
      }
    case "call":
    case "scale":
      {
        const v = 3 * n + 1;
        const argument = cell("EDI", word(n), all(4));
        emit("mov edi, " + n, "argument", [
          argument
        ], "EDI ← " + n);
        if (id === "call") {
          rsp = 0x2000;
          const slot = cell("[RSP]", octets(0x5050n, 8), all(8), 0x1ff8);
          emit("push rbp", "align", [
            cell("[RSP]", octets(0x2100n, 8), all(8), rsp)
          ], "0x2008 → 0x2000");
          rsp -= 8;
          emit("call .scale", "call", [
            {
              ...argument,
              hot: []
            },
            slot
          ], "0x5050 → [0x1FF8]");
          const pop = code("pop rbp"), ret = code("ret");
          label(".scale");
          emit("lea eax, [rdi+rdi*2+1]", "scale", [
            eax(v),
            {
              ...slot,
              hot: []
            }
          ], n + " + 2 × " + n + " + 1 → " + v);
          rsp += 8;
          emit("ret", "resume", [
            rax(BigInt(v))
          ], "→ 0x5050");
          rsp += 8;
          frame(pop, "popbp", [
            cell("RBP", octets(0x2100n, 8), all(8))
          ], "[0x2000] → RBP");
          rsp += 8;
          frame(ret, "finish", [
            rax(BigInt(v))
          ], "EAX → " + v, v);
        } else {
          emit("lea eax, [rdi+rdi*2+1]", "scale", [
            eax(v)
          ], n + " + 2 × " + n + " + 1 → " + v);
          finish(v);
        }
        break;
      }
    case "interface":
      {
        emit("mov ecx, " + n, "fourth", [
          cell("ECX", word(n), all(4))
        ], "ECX ← " + n);
        emit("mov r10d, ecx", "kernel", [
          cell("R10D", word(n), all(4))
        ], "ECX → R10D");
        emit("mov eax, r10d", "copy", [
          eax(n)
        ], "R10D → EAX");
        finish(n);
        break;
      }
    case "elf":
      {
        const bytes = [
          0xb8,
          ...word(n),
          0xc3
        ];
        frame(0, "magic", [
          cell("ELF / e_ident", [
            127,
            69,
            76,
            70,
            2,
            1,
            1,
            0
          ], all(6), 0)
        ], "7F 45 4C 46 → ELF64 · LE");
        frame(1, "section", [
          cell("e_type / e_machine", [
            1,
            0,
            62,
            0
          ], [
            0,
            2
          ], 16),
          cell(".text", bytes, [], 64)
        ], "ET_REL · EM_X86_64");
        frame(code("mov eax, " + n), "decode", [
          cell(".text", bytes, [
            0,
            1,
            2,
            3,
            4
          ], 64),
          eax(n)
        ], "B8 + imm32 → EAX");
        frame(code("ret"), "returnByte", [
          cell(".text", bytes, [
            5
          ], 64)
        ], "C3 → RET", n);
        break;
      }
  }
  lines.push('.section .note.GNU-stack,"",@progbits');
  return {
    lines,
    steps
  };
}
