export function meetsObjective(s) {
  if (s.kind === "register") return s.value === 0n && s.flags.CF && s.flags.ZF;
  if (s.kind === "stack") {
    return s.rsp === 0x8000 && s.rbp === 0x8020n && s.rip === 0x401005n && !s.words.length;
  }
  return s.blocks.some((b)=>b.owner === "C" && b.start === 0 && b.size === 8) && s.blocks.some((b)=>b.owner === "B" && b.start === 16 && b.size === 16);
}
