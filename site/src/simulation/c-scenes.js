// Bounded examples only. Addresses identify slots in a conceptual LP64 model.
export const cRanges = {
  "c-review": [
    0,
    4,
    1
  ],
  "c-bounds": [
    0,
    5,
    3
  ],
  "c-values": [
    1,
    12,
    3
  ],
  "c-width": [
    0,
    1024,
    258
  ],
  "c-branch": [
    0,
    12,
    0
  ],
  "c-repeat": [
    0,
    6,
    3
  ],
  "c-calls": [
    0,
    12,
    2
  ],
  "c-array": [
    0,
    2,
    1
  ],
  "c-text": [
    0,
    3,
    1
  ],
  "c-pointer": [
    0,
    255,
    9
  ],
  "c-layout": [
    0,
    1024,
    258
  ],
  "c-frames": [
    0,
    20,
    5
  ],
  "c-heap": [
    0,
    255,
    42
  ]
};
function word(n) {
  return [
    n & 255,
    n >>> 8 & 255,
    n >>> 16 & 255,
    n >>> 24
  ];
}
const integer = (name, n, address = 0x1000)=>({
    name: name + " = " + n,
    address,
    data: word(n)
  });
export function cScene(id, original, n, failure = false) {
  if (!Object.hasOwn(cRanges, id)) throw RangeError("Unknown lesson");
  const [min, max] = cRanges[id];
  if (!Number.isInteger(n) || n < min || n > max || failure && id !== "c-heap") throw RangeError("Outside teaching model");
  let source = original;
  const replace = (from, to)=>{
    if (!source.includes(from)) throw Error("Changed source for " + id);
    source = source.replaceAll(from, to);
  };
  const steps = [];
  const push = (line, reason, slots, flow = [], output = "")=>steps.push({
      line,
      reason,
      slots,
      flow,
      output
    });
  switch(id){
    case "c-review":
      {
        replace("{1, 9, 8}", "{" + n + ", 9, 8}");
        const record = {
          name: "r",
          address: 0x1000,
          data: [
            n,
            9,
            8
          ],
          active: 0
        };
        const available = {
          name: "available",
          address: 0x1008,
          data: [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        };
        push(2, "header", [
          record
        ]);
        push(3, "payload", [
          record,
          available
        ], [
          "3 − 1 → 2"
        ]);
        push(4, n === 2 ? "exact" : n < 2 ? "tail" : "shortRecord", [
          record,
          available
        ], [
          n + " ≤ 2 → " + Number(n <= 2),
          n + " == 2 → " + Number(n === 2)
        ], Number(n <= 2) + " " + Number(n === 2));
        break;
      }
    case "c-bounds":
      {
        replace("fits(3, 3)", "fits(" + n + ", 3)");
        const slots = (index)=>[
            {
              name: "i",
              address: 0x1000,
              data: [
                index,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ]
            },
            {
              name: "n",
              address: 0x1008,
              data: [
                3,
                0,
                0,
                0,
                0,
                0,
                0,
                0
              ]
            }
          ];
        push(2, "control", slots(2), [
          "2 ≤ 3 → 1"
        ]);
        push(2, n === 3 ? "onePast" : n < 3 ? "validIndex" : "outside", slots(n), [
          n + " ≤ 3 → " + Number(n <= 3),
          n + " < 3 → " + Number(n < 3)
        ]);
        push(5, "decision", [], [
          "fits(2, 3)",
          "fits(" + n + ", 3)"
        ], "1 " + Number(n <= 3));
        break;
      }
    case "c-values":
      {
        replace("used = 3", "used = " + n);
        push(2, "init", [
          integer("used", n)
        ]);
        push(3, "subtract", [
          integer("used", n - 1)
        ], [
          n + " − 1 → " + (n - 1)
        ]);
        push(4, "show", [
          integer("used", n - 1)
        ], [], String(n - 1));
        break;
      }
    case "c-width":
      {
        replace("number = 258", "number = " + n);
        const obj = integer("number", n);
        push(2, "order", [
          obj
        ], [
          n % 256 + " + 256 × " + Math.floor(n / 256)
        ]);
        push(3, "size", [
          obj
        ], [
          "sizeof number → 4"
        ], n + " 4");
        break;
      }
    case "c-branch":
      {
        replace("visitors = 0", "visitors = " + n);
        const slots = [
          integer("visitors", n)
        ];
        push(2, "init", slots);
        push(3, n ? "positive" : "zero", slots, [
          n + " > 0 → " + Number(n > 0)
        ]);
        push(n ? 4 : 6, n ? "share" : "wait", slots, [], n ? String(Math.floor(12 / n)) : "Wait");
        break;
      }
    case "c-repeat":
      {
        replace("i <= 3", "i <= " + n);
        let sum = 0;
        const state = (i)=>[
            integer("total", sum),
            integer("i", i, 0x1004)
          ];
        push(2, "init", [
          integer("total", 0)
        ]);
        for(let i = 1; i <= n; i++){
          push(3, "test", state(i), [
            i + " ≤ " + n + " → 1"
          ]);
          const before = sum;
          sum += i;
          push(4, "sum", state(i), [
            before + " + " + i + " → " + sum
          ]);
        }
        push(3, "exit", state(n + 1), [
          n + 1 + " ≤ " + n + " → 0"
        ]);
        push(6, "expired", [
          integer("total", sum)
        ], [], String(sum));
        break;
      }
    case "c-calls":
    case "c-frames":
      {
        const fee = id === "c-frames", a = fee ? "price" : "order", b = fee ? "base" : "trays", result = fee ? "paid" : "result", v = fee ? n + 2 : n * 6;
        replace(a + " = " + (fee ? 5 : 2), a + " = " + n);
        const outer = integer(a, n, 0x1010), inner = integer(b, n, 0x1008), start = fee ? 6 : 5;
        const flow = [
          "main → " + (fee ? "fee" : "jars") + "(" + n + ")"
        ];
        push(start, "caller", [
          outer
        ], [
          "main"
        ]);
        push(start + 1, "copy", [
          outer,
          inner
        ], flow);
        const frames = [
          outer,
          inner
        ];
        if (fee) {
          frames.push(integer("total", v, 0x1004));
          push(2, "local", frames, flow);
        }
        push(fee ? 3 : 2, "return", frames, [
          "main ← " + v
        ]);
        const after = [
          outer,
          integer(result, v, 0x1014)
        ];
        push(start + 1, "resume", after, [
          "main"
        ]);
        push(start + 2, "show", after, [], fee ? String(v) : n + " " + v);
        break;
      }
    case "c-array":
    case "c-text":
      {
        const text = id === "c-text", key = text ? "tag" : "a", data = text ? [
          66,
          85,
          83,
          0
        ] : [
          10,
          20,
          30
        ], modified = [
          ...data
        ];
        replace(key + "[1]", key + "[" + n + "]");
        modified[n] = text ? 0 : 25;
        const slot = (v)=>({
            name: key,
            data: v,
            address: 0x1000,
            labels: v.map((x, i)=>text ? x ? String.fromCharCode(x) : "NUL" : "[" + i + "]")
          });
        push(2, text ? "letters" : "elements", [
          slot(data)
        ]);
        push(3, text ? "nul" : "edit", [
          {
            ...slot(modified),
            active: n
          }
        ], [
          key + "[" + n + "] → 0x" + (0x1000 + n).toString(16)
        ]);
        push(4, text ? "stop" : "show", [
          {
            ...slot(modified),
            active: n
          }
        ], [], text ? "BUS".slice(0, n) : "25");
        break;
      }
    case "c-pointer":
      {
        replace("*p = 9", "*p = " + n);
        const pointer = {
          name: "p = &count",
          address: 0x1010,
          data: [
            0,
            16,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        };
        const link = [
          "p → 0x1000 → count"
        ];
        push(2, "init", [
          integer("count", 4)
        ]);
        push(3, "point", [
          pointer,
          integer("count", 4)
        ], link);
        push(4, "store", [
          pointer,
          integer("count", n)
        ], link);
        push(5, "alias", [
          pointer,
          integer("count", n)
        ], link, n + " " + n);
        break;
      }
    case "c-layout":
      {
        replace("{1, 258}", "{1, " + n + "}");
        const sample = {
          name: "s",
          address: 0x1000,
          data: [
            1,
            "pad",
            "pad",
            "pad",
            ...word(n)
          ],
          labels: [
            "tag",
            "—",
            "—",
            "—",
            "count",
            "+1",
            "+2",
            "+3"
          ]
        };
        push(4, "layout", [
          sample
        ], [
          "tag → +0",
          "count → +4"
        ]);
        push(5, "measure", [
          sample
        ], [
          "sizeof s → 8",
          "offsetof → 4"
        ], "8 4 " + n);
        break;
      }
    case "c-heap":
      {
        replace("*p = 42", "*p = " + n);
        if (failure) {
          push(3, "fail", [], [
            "p = NULL"
          ]);
          push(4, "reject", [], [
            "return 1"
          ], "Unavailable");
          break;
        }
        const link = [
          "p → 0x2000"
        ], unknown = {
          name: "*p",
          address: 0x2000,
          data: [
            "?",
            "?",
            "?",
            "?"
          ]
        }, obj = integer("*p", n, 0x2000);
        push(3, "request", [
          unknown
        ], link);
        push(4, "available", [
          unknown
        ], link);
        push(5, "initialize", [
          obj
        ], link);
        push(6, "show", [
          obj
        ], link, String(n));
        push(7, "release", [], [
          "free(p)"
        ], String(n));
        push(8, "clear", [], [
          "p = NULL"
        ], String(n));
        break;
      }
  }
  return {
    source,
    steps
  };
}
