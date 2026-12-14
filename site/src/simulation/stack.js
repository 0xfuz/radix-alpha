// Single-thread, qword-only System V AMD64 teaching frame. Addresses are synthetic.
export const stackTop = 0x8000;
export const initialStack = ()=>({
    kind: "stack",
    rsp: stackTop,
    rbp: 0x8020n,
    rip: 0x401000n,
    rax: 0n,
    words: []
  });
export function stackStep(s, a) {
  // Instruction lengths of the fixed encoding: push imm32=5, push/pop rbp=1,
  // mov rbp,rsp=3, call rel32=5, pop rax=1, ret=1.
  if (a.op === "FRAME") return {
    ...s,
    rbp: BigInt(s.rsp),
    rip: s.rip + 3n
  };
  if (a.op === "PUSH" || a.op === "CALL" || a.op === "SAVE_RBP") {
    if (s.words.length >= 16) throw Error("stackFull");
    if (a.op === "CALL" && s.rsp % 16 !== 0) throw Error("alignment");
    if (a.op === "PUSH" && (a.value < 0n || a.value > 0x7fffffffn)) throw Error("pushRange");
    const value = a.op === "PUSH" ? a.value : a.op === "CALL" ? s.rip + 5n : s.rbp;
    return {
      ...s,
      rsp: s.rsp - 8,
      words: [
        value,
        ...s.words
      ],
      rip: a.op === "CALL" ? 0x401100n : s.rip + BigInt(a.op === "PUSH" ? 5 : 1)
    };
  }
  if (!s.words.length) throw Error("stackEmpty");
  return {
    ...s,
    rsp: s.rsp + 8,
    words: s.words.slice(1),
    rax: a.op === "POP" ? s.words[0] : s.rax,
    rbp: a.op === "RESTORE_RBP" ? s.words[0] : s.rbp,
    rip: a.op === "RET" ? s.words[0] : s.rip + 1n
  };
}
