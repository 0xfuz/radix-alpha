export const heapSize = 64;
export const heapBase = 0x1000;
export const initialHeap = ()=>({
    kind: "heap",
    blocks: [
      {
        start: 0,
        size: heapSize,
        owner: null
      }
    ]
  });
export function heapStep(s, a) {
  if (!/^[A-Za-z][A-Za-z0-9_]{0,11}$/.test(a.owner)) throw Error("owner");
  const owned = s.blocks.findIndex((b)=>b.owner === a.owner);
  const blocks = [
    ...s.blocks
  ];
  if (a.op === "ALLOC") {
    if (owned >= 0) throw Error("duplicate");
    if (!Number.isInteger(a.size) || a.size < 1 || a.size > heapSize) throw Error("size");
    const size = Math.ceil(a.size / 8) * 8;
    const index = blocks.findIndex((b)=>b.owner === null && b.size >= size);
    if (index < 0) throw Error("space");
    const b = blocks[index];
    const parts = [
      {
        start: b.start,
        size,
        owner: a.owner
      }
    ];
    if (size < b.size) parts.push({
      start: b.start + size,
      size: b.size - size,
      owner: null
    });
    blocks.splice(index, 1, ...parts);
  } else {
    if (owned < 0) throw Error("unknownOwner");
    blocks[owned] = {
      ...blocks[owned],
      owner: null
    };
    for(let i = blocks.length - 1; i > 0; i--){
      if (blocks[i].owner === null && blocks[i - 1].owner === null) {
        blocks.splice(i - 1, 2, {
          start: blocks[i - 1].start,
          size: blocks[i - 1].size + blocks[i].size,
          owner: null
        });
      }
    }
  }
  return {
    kind: "heap",
    blocks
  };
}
