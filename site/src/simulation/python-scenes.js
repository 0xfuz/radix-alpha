import { valueFor } from "./python-inputs.js";
export const experiments = [
  "debugging",
  "encoding",
  "compare-captures",
  "first-line",
  "dictionaries",
  "scope",
  "exceptions",
  "strings",
  "lists",
  "loops",
  "while",
  "functions",
  "decisions",
  "bytes",
  "records",
  "types",
  "conversion",
  "division",
  "logic",
  "iteration",
  "sets",
  "nested",
  "stream",
  "objects",
  "masks",
  "buffer",
  "headers",
  "controls"
];
export function simulate(id, alternate = false, amount) {
  const n = valueFor(id, alternate, amount);
  const steps = [];
  const step = (line, reason, cells, focus = -1, output = "")=>steps.push({
      line,
      reason,
      cells: [
        ...cells
      ],
      focus,
      output
    });
  let source;
  switch(id){
    case "first-line":
      {
        const labels = alternate ? [
          "WEST",
          "EAST"
        ] : [
          "EAST",
          "WEST"
        ];
        source = labels.map((label)=>'print("' + label + '")').join("\n");
        step(0, "first", [
          "print",
          "→",
          labels[0]
        ], 2, labels[0]);
        step(1, "second", [
          "print",
          "→",
          labels[1]
        ], 2, labels.join("\n"));
        break;
      }
    case "scope":
      {
        source = "n = " + n + "\ndef next_count(n):\n    return n + 1\nprint(next_count(2), n)";
        const outer = "n = " + n;
        step(0, "outer", [
          outer
        ], 0);
        step(1, "define", [
          outer,
          "next_count(n)"
        ]);
        step(3, "inner", [
          outer,
          "next_count → n = 2"
        ], 1);
        step(2, "give", [
          outer,
          "2 + 1 → 3"
        ], 1);
        step(3, "outside", [
          outer,
          "print(3, n)"
        ], 0, "3 " + n);
        break;
      }
    case "exceptions":
      {
        const values = alternate ? [
          "-",
          "0"
        ] : [
          "0",
          "-"
        ];
        source = "for text in " + JSON.stringify(values).replace(",", ", ") + ':\n    try:\n        count = int(text)\n    except ValueError:\n        print("missing")\n    else:\n        print(count)';
        const out = [];
        const names = [];
        for (const v of values){
          names[0] = 'text = "' + v + '"';
          step(0, "takeText", names, 0, out.join("\n"));
          if (v === "-") {
            step(2, "fail", names, 0, out.join("\n"));
            step(3, "handle", names, 0, out.join("\n"));
            out.push("missing");
            step(4, "report", names, 0, out.join("\n"));
          } else {
            names[1] = "count = 0";
            step(2, "convert", names, 1, out.join("\n"));
            out.push("0");
            step(6, "success", names, 1, out.join("\n"));
          }
        }
        step(0, "end", names, -1, out.join("\n"));
        break;
      }
    case "dictionaries":
      {
        const names = alternate ? [
          "E",
          "W",
          "W"
        ] : [
          "E",
          "W",
          "E"
        ];
        source = "counts = {}\nfor name in " + JSON.stringify(names).replaceAll(",", ", ") + ':\n    counts[name] = counts.get(name, 0) + 1\nprint(counts["E"])';
        const counts = new Map();
        const entries = ()=>Array.from(counts, ([k, n])=>k + " → " + n);
        step(0, "empty", [
          "{}"
        ]);
        for (const name of names){
          step(1, "key", [
            'name = "' + name + '"',
            ...entries()
          ], 0);
          const old = counts.get(name) ?? 0;
          counts.set(name, old + 1);
          step(2, old ? "increment" : "create", entries(), [
            ...counts.keys()
          ].indexOf(name));
        }
        step(1, "end", entries());
        step(3, "lookup", entries(), 0, String(counts.get("E")));
        break;
      }
    case "strings":
      {
        const text = alternate ? "N-125" : "EAST-07", end = text.indexOf("-");
        source = 'label = "' + text + '"\nplace = label[0:' + end + "]\nprint(place, label[" + (end + 1) + ":])";
        step(0, "index", [
          ...text
        ]);
        step(1, "exclude", [
          ...text
        ], end);
        step(2, "skip", [
          ...text
        ], end, text.slice(0, end) + " " + text.slice(end + 1));
        break;
      }
    case "loops":
      {
        const group = alternate ? [] : [
          2,
          3,
          1
        ];
        source = "total = 0\nfor size in [" + group.join(", ") + "]:\n    total = total + size\nprint(total)";
        let total = 0;
        const state = ()=>[
            ...group.map(String),
            "total = " + total
          ];
        step(0, "init", state(), group.length);
        for (const [i, n] of group.entries()){
          step(1, "take", state(), i);
          total += n;
          step(2, "add", state(), group.length);
        }
        step(1, "end", state());
        step(3, "show", state(), group.length, String(total));
        break;
      }
    case "while":
      {
        let left = n;
        source = "left = " + left + '\nwhile left > 0:\n    print(left)\n    left = left - 1\nprint("done")';
        const seen = [];
        const state = ()=>[
            "left = " + left
          ];
        step(0, "init", state(), 0);
        while(left > 0){
          step(1, "yes", state(), 0, seen.join("\n"));
          seen.push(String(left));
          step(2, "show", state(), 0, seen.join("\n"));
          left--;
          step(3, "subtract", state(), 0, seen.join("\n"));
        }
        step(1, "no", state(), 0, seen.join("\n"));
        step(4, "show", state(), 0, [
          ...seen,
          "done"
        ].join("\n"));
        break;
      }
    case "decisions":
      {
        const count = n, ok = count < 3;
        source = "count = " + count + '\nif count < 3:\n    print("space")\nelse:\n    print("stop")';
        const cells = [
          "count = " + count
        ];
        step(0, "init", cells, 0);
        cells.push(count + " < 3", String(ok ? "True" : "False"));
        step(1, ok ? "yes" : "else", cells, 2);
        step(ok ? 2 : 4, "branch", cells, 2, ok ? "space" : "stop");
        break;
      }
    case "lists":
      {
        const a = [
          4,
          4
        ], b = alternate ? [
          ...a
        ] : a;
        source = "readings = [4, 4]\nview = readings" + (alternate ? "[:]" : "") + "\nreadings[1] = 5\nview.append(6)\nprint(readings)";
        const list = (v)=>"[" + v.join(", ") + "]";
        const state = ()=>[
            "readings → " + list(a),
            "view → " + list(b)
          ];
        step(0, "init", state().slice(0, 1), 0);
        step(1, alternate ? "copy" : "share", state(), 1);
        a[1] = 5;
        step(2, "replace", state(), 0);
        b.push(6);
        step(3, "append", state(), 1);
        step(4, "show", state(), 0, list(a));
        break;
      }
    case "functions":
      {
        const a = n, first = a + 3;
        source = "def add(a, b):\n    return a + b\nfirst = add(" + a + ", 3)\nprint(add(first, 1))";
        step(0, "define", [
          "add(a, b)"
        ]);
        step(2, "call", [
          "a = " + a,
          "b = 3"
        ]);
        step(1, "give", [
          "a + b",
          "→ " + first
        ], 1);
        step(2, "save", [
          "first = " + first
        ], 0);
        step(3, "call", [
          "a = " + first,
          "b = 1"
        ]);
        step(1, "give", [
          "a + b",
          "→ " + (first + 1)
        ], 1);
        step(3, "show", [
          "first = " + first,
          "print(" + (first + 1) + ")"
        ], 1, String(first + 1));
        break;
      }
    case "bytes":
      {
        const [a, b] = [
          n,
          alternate ? 2 : 1
        ], little = a + 256 * b, big = 256 * a + b;
        source = "raw = bytes([" + a + ", " + b + '])\nprint(int.from_bytes(raw, "little"))\nprint(int.from_bytes(raw, "big"))';
        step(0, "index", [
          String(a),
          String(b)
        ]);
        step(1, "little", [
          a + " × 1",
          b + " × 256",
          "= " + little
        ], 1, String(little));
        step(2, "big", [
          a + " × 256",
          b + " × 1",
          "= " + big
        ], 0, little + "\n" + big);
        break;
      }
    case "records":
      {
        source = "raw = bytes([" + n + ", 8, 9])\nprint(raw[0], len(raw[1:]))";
        const record = [
          n,
          8,
          9
        ];
        step(0, "claim", record.map(String), 0);
        step(1, n === record.length - 1 ? "exact" : n < 2 ? "excess" : "short", [
          "raw[0] = " + n,
          "len(raw[1:]) = " + (record.length - 1)
        ], 1, n + " " + (record.length - 1));
        break;
      }
    case "types":
    case "conversion":
      {
        const first = id === "types", name = first ? "label" : "code", text = String(n).padStart(3, "0"), label = name + ' → "' + text + '" (str)';
        source = name + ' = "' + text + '"\ncount = int(' + name + ")\n" + (first ? "print(label, count)" : 'print(code, "total=" + str(count))');
        const state = [
          label,
          "count → " + n + " (int)"
        ];
        step(0, "digits", [
          label
        ], 0);
        step(1, "number", state, 1);
        step(2, first ? "keepDigits" : "combine", state, 0, text + " " + (first ? "" : "total=") + n);
        break;
      }
    case "division":
      {
        const q = Math.floor(n / 5), r = n % 5;
        source = "labels = " + n + "\nfull = labels // 5\nloose = labels % 5\nprint(full, loose)";
        const cells = [
          "labels = " + n
        ];
        step(0, "init", cells, 0);
        cells.push("full = " + q);
        step(1, "whole", cells, 1);
        cells.push("loose = " + r);
        step(2, "leftover", cells, 2);
        step(3, "rebuild", [
          ...cells,
          q + " × 5 + " + r + " = " + n
        ], 3, q + " " + r);
        break;
      }
    case "logic":
      {
        source = "boxes = " + n + '\nif boxes != 0 and 12 / boxes > 2:\n    print("busy")\nelse:\n    print("no alert")';
        const cells = [
          "boxes = " + n
        ], ok = n > 0 && 12 / n > 2;
        step(0, "init", cells, 0);
        cells.push(n + " != 0 → " + (n ? "True" : "False"));
        step(1, n ? "secondTest" : "guard", cells, 1);
        if (n) {
          cells.push("12 / " + n + " > 2 → " + (ok ? "True" : "False"));
          step(1, ok ? "yes" : "else", cells, 2);
        }
        step(ok ? 2 : 4, "branch", cells, cells.length - 1, ok ? "busy" : "no alert");
        break;
      }
    case "iteration":
      {
        const data = alternate ? [
          4,
          2,
          1
        ] : [
          4,
          0,
          0
        ];
        source = "found = None\nfor i, value in enumerate([" + data.join(", ") + "]):\n    if value == 0:\n        found = i\n        break\nprint(found)";
        let found = "None";
        step(0, "sentinel", [
          "found = None"
        ], 0);
        for (const [i, v] of data.entries()){
          const state = [
            "found = None",
            "i = " + i,
            "value = " + v
          ];
          step(1, "pairIndex", state, 1);
          step(2, v ? "miss" : "hit", state, 2);
          if (!v) {
            found = String(i);
            state[0] = "found = " + found;
            step(3, "holdIndex", state, 0);
            step(4, "stopLoop", state, 0);
            break;
          }
        }
        if (found === "None") step(1, "end", [
          "found = None"
        ]);
        step(5, "show", [
          "found = " + found
        ], 0, found);
        break;
      }
    case "sets":
      {
        const data = alternate ? [
          "E",
          "W",
          "E"
        ] : [
          "E",
          "E",
          "W"
        ], seen = new Set(), out = [];
        source = "seen = set()\nfor name in " + JSON.stringify(data).replaceAll(",", ", ") + ":\n    print(name in seen)\n    seen.add(name)";
        const entries = ()=>[
            "seen = " + (seen.size ? "{" + [
              ...seen
            ].sort().map((v)=>'"' + v + '"').join(", ") + "}" : "set()")
          ];
        step(0, "emptySet", entries(), 0);
        for (const name of data){
          const key = 'name = "' + name + '"', old = seen.has(name);
          step(1, "nextName", [
            key,
            ...entries()
          ], 0, out.join("\n"));
          out.push(old ? "True" : "False");
          step(2, "member", [
            key,
            ...entries()
          ], 1, out.join("\n"));
          seen.add(name);
          step(3, old ? "repeatMember" : "newMember", [
            key,
            ...entries()
          ], 1, out.join("\n"));
        }
        step(1, "end", entries(), 0, out.join("\n"));
        break;
      }
    case "nested":
      {
        source = "log = []\nrows = [log, log" + (alternate ? "[:]" : "") + "]\nrows[0].append(7)\nprint(rows, rows[0] is rows[1])";
        const edges = (edited)=>[
            "log → A",
            "rows[0] → A",
            "rows[1] → " + (alternate ? "B" : "A"),
            "A = " + (edited ? "[7]" : "[]"),
            ...alternate ? [
              "B = []"
            ] : []
          ];
        step(0, "rowName", [
          "log → A",
          "A = []"
        ], 1);
        step(1, alternate ? "rowCopy" : "rowShared", edges(false), 2);
        step(2, alternate ? "oneRow" : "bothRows", edges(true), 3);
        step(3, "identity", edges(true), 2, alternate ? "[[7], []] False" : "[[7], [7]] True");
        break;
      }
    case "stream":
      {
        const text = alternate ? "TRAIN" : "OK", count = text.length;
        source = 'import io\nwith io.StringIO() as report:\n    print(report.write("' + text + '"))\n    print(len(report.read()))\n    report.seek(0)\n    print(report.read())';
        step(0, "io", [
          "io"
        ]);
        step(1, "streamOpen", [
          "▏"
        ], 0);
        step(2, "writeText", [
          ...text,
          "▏"
        ], count, String(count));
        step(3, "atEnd", [
          ...text,
          "▏"
        ], count, count + "\n0");
        step(4, "rewind", [
          "▏",
          ...text
        ], 0, count + "\n0");
        const out = count + "\n0\n" + text;
        step(5, "consume", [
          ...text,
          "▏"
        ], count, out);
        step(1, "closed", [
          "report.closed = True"
        ], 0, out);
        break;
      }
    case "objects":
      {
        const name = alternate ? "b" : "a";
        source = "class Desk:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count = self.count + 1\na = Desk()\nb = Desk()\n" + name + ".add()\nprint(a.count, b.count)";
        step(0, "classStart", [
          "Desk"
        ]);
        step(1, "install", [
          "__init__"
        ]);
        step(3, "install", [
          "__init__",
          "add"
        ], 1);
        const state = [];
        for (const [i, label] of [
          "a",
          "b"
        ].entries()){
          step(5 + i, "construct", [
            ...state,
            "self → " + (i ? "B" : "A")
          ], i);
          step(2, "field", [
            ...state,
            "self.count = 0"
          ], i);
          state.push(label + ".count = 0");
          step(5 + i, "instance", state, i);
        }
        const ix = Number(alternate);
        step(7, "receiver", [
          ...state,
          "self → " + (ix ? "B" : "A")
        ], ix);
        state[ix] = name + ".count = 1";
        step(4, "mutateField", state, ix);
        step(8, "show", state, ix, alternate ? "0 1" : "1 0");
        break;
      }
    case "masks":
      {
        source = "status = 0b" + n.toString(2).padStart(4, "0") + "\nmask = 1 << 2\nprint(status & mask, (status & mask) != 0)";
        const bits = (v)=>v.toString(2).padStart(8, "0"), cells = [
          "status  " + bits(n)
        ];
        step(0, "bitWord", cells, 0);
        cells.push("mask    " + bits(4));
        step(1, "shift", cells, 1);
        cells.push("&       " + bits(n & 4));
        step(2, "isolate", cells, 2, (n & 4) + " " + (n & 4 ? "True" : "False"));
        break;
      }
    case "buffer":
      {
        source = "raw = bytes([2, 8, 9])\nwork = bytearray(raw)\nwork[1] = " + n + "\nprint(raw.hex(), work.hex())";
        const hex = "02" + n.toString(16).padStart(2, "0") + "09", cells = [
          "raw → 02 08 09"
        ];
        step(0, "immutable", cells, 0);
        cells.push("work → 02 08 09");
        step(1, "newBuffer", cells, 1);
        cells[1] = "work → 02 " + hex.slice(2, 4) + " 09";
        step(2, "editByte", cells, 1);
        step(3, "hexPair", cells, 1, "020809 " + hex);
        break;
      }
    case "headers":
      {
        source = 'import struct\nheader = struct.Struct("<BH")\nraw = bytes([1, 2, ' + n + "])\nprint(header.size, header.unpack(raw))";
        step(0, "struct", [
          "struct"
        ]);
        step(1, "format", [
          "B → 1",
          "H → 2",
          "size = 3"
        ], 2);
        step(2, "wire", [
          "B [1]",
          "H [2, " + n + "]"
        ], 1);
        step(3, "weight", [
          "B → 1",
          "H → 2 + 256 × " + n
        ], 1, "3 (1, " + (2 + 256 * n) + ")");
        break;
      }
    case "controls":
      {
        source = "a = bytes([1, 7])\nb = bytes([1, " + n + "])\nprint(len(a) == len(b), a == b)";
        const cells = [
          "a → [1, 7]"
        ];
        step(0, "baseline", cells, 0);
        cells.push("b → [1, " + n + "]");
        step(1, "sample", cells, 1);
        cells.push("2 == 2 → True");
        step(2, "lengthOnly", cells, 2);
        const match = n === 7 ? "True" : "False";
        step(2, "sameBytes", [
          ...cells,
          "a == b → " + match
        ], 3, "True " + match);
        break;
      }
    case "debugging":
      {
        const op = alternate ? "<=" : "<";
        source = "def fits(n):\n    return n " + op + " 3\nfor case in [(2, True), (3, False)]:\n    n, expected = case\n    print(n, fits(n) == expected)";
        const output = [], truth = (x)=>x ? "True" : "False";
        step(0, "define", [
          "fits(n)"
        ]);
        for (const count of [
          2,
          3
        ]){
          const expected = count === 2, observed = alternate ? count <= 3 : count < 3;
          step(2, "testInput", [
            "case = (" + count + ", " + truth(expected) + ")"
          ], 0, output.join("\n"));
          const cells = [
            "n = " + count,
            "expected = " + truth(expected)
          ];
          step(3, "testOracle", cells, 1, output.join("\n"));
          step(4, "testCall", cells, 0, output.join("\n"));
          cells.push(count + " " + op + " 3 → " + truth(observed));
          step(1, "testObserved", cells, 2, output.join("\n"));
          output.push(count + " " + truth(observed === expected));
          step(4, observed === expected ? "testPassed" : "testFailed", [
            ...cells,
            truth(observed) + " == " + truth(expected)
          ], 3, output.join("\n"));
        }
        step(2, "end", [
          "2 → True",
          "3 → " + truth(!alternate)
        ], -1, output.join("\n"));
        break;
      }
    case "encoding":
      {
        const name = alternate ? "AM" : "Aم";
        source = 'name = "' + name + '"\nraw = name.encode("utf-8")\nprint(len(name), len(raw), raw.hex())';
        const raw = new TextEncoder().encode(name);
        const hex = [
          ...raw
        ].map((b)=>b.toString(16).padStart(2, "0"));
        step(0, "points", Array.from(name), 1);
        const groups = [
          "A → " + hex[0],
          name[1] + " → " + hex.slice(1).join(" ")
        ];
        step(1, "utf", groups, 1);
        step(2, "units", [
          ...groups,
          "len(raw) = " + raw.length
        ], 2, "2 " + raw.length + " " + hex.join(""));
        break;
      }
    case "compare-captures":
      {
        const data = alternate ? [
          2,
          4,
          7
        ] : [
          2,
          7,
          4
        ];
        source = "left = bytes([2, 4, 7])\nright = bytes([" + data.join(", ") + "])\nprint(left == right)";
        const cells = [
          "left → [2, 4, 7]"
        ];
        step(0, "baseline", cells, 0);
        cells.push("right → [" + data.join(", ") + "]");
        step(1, "layout", cells, 1);
        for (const [i, item] of [
          2,
          4,
          7
        ].entries()){
          const same = item === data[i], last = i === 2 || !same;
          step(2, same ? last ? "allEqual" : "oneEqual" : "firstMismatch", [
            ...cells,
            "[" + i + "]  " + item + " == " + data[i]
          ], 2, last ? same ? "True" : "False" : "");
          if (!same) break;
        }
        break;
      }
    default:
      throw Error("Unsupported example");
  }
  return {
    source,
    steps
  };
}
