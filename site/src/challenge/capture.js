// Decode data only. Field widths and exact length are checked before reading frames.
export function decode(data) {
  if (data.length < 8 || data.length > 136) throw Error("capture");
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  if (view.getUint32(0) !== 0x52445831 || data[4] !== 1 || data[5] !== 8) throw Error("capture");
  const count = view.getUint16(6, true);
  if (count !== 3 || data.length !== 8 + 8 * count) throw Error("capture");
  return Array.from({
    length: count
  }, (_, i)=>view.getBigUint64(8 + i * 8, true));
}
export function validateEvidence(frames, offset, alias, delta) {
  if (frames.length !== 3) return false;
  const diff = frames[0] ^ frames[1];
  const changed = Array.from({
    length: 8
  }, (_, i)=>Number(diff >> BigInt(8 * i) & 255n) !== 0);
  return Number.isInteger(offset) && changed.filter(Boolean).length === 1 && changed[offset] === true && alias === "EAX" && frames[1] !== frames[2] && BigInt.asUintN(32, frames[1]) === frames[2] && delta === diff;
}
