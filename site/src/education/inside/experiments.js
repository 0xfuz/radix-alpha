import { exhibits } from "./exhibits.js";
export const experimentFor = {
  "journal-case": "journal",
  "binding-review": "segments",
  "mapping-case": "segments",
  wire: "bytes",
  triage: "buckets",
  layout: "layout",
  lifetime: "lifetime",
  "effective-address": "address",
  predicate: "compare",
  format: "bytes",
  ownership: "lifetime",
  "campaign-review": "capacity",
  "relay-case": "bytes",
  "handoff-case": "lifetime",
  "release-case": "matrix"
};
// The hex exhibits are produced from the exact bytes in the downloadable capture.
export function captureBytes(pack) {
  const item = exhibits[pack].find((e)=>e.name === "capture.itb · HEX");
  if (!item) return new Uint8Array();
  return Uint8Array.from(item.text.split("\n").flatMap((line)=>line.slice(6).trim().split(/\s+/).map((n)=>Number.parseInt(n, 16))));
}
export function inspectWord(data, offset, little, signed) {
  if (!Number.isInteger(offset) || offset < 0 || offset + 2 > data.length) throw Error("word range");
  const v = new DataView(data.buffer, data.byteOffset, data.byteLength);
  return signed ? v.getInt16(offset, little) : v.getUint16(offset, little);
}
export function admission(span, records, live) {
  if (![
    span,
    records
  ].every((n)=>Number.isInteger(n) && n >= 0 && n <= 255)) throw Error("model range");
  const slots = Math.floor(span / 6), fits = records <= slots;
  return {
    slots,
    fits,
    accepted: fits && live,
    before: records === 0 || records < slots
  };
}
export function reportGroups(triple) {
  const csv = exhibits.campaign.find((e)=>e.name === "reports.csv");
  const groups = new Map();
  for (const line of csv.text.trim().split("\n").slice(1)){
    const [, build, category, frame, pc] = line.split(",");
    const label = triple ? [
      build,
      category,
      frame
    ].join(" / ") : pc;
    groups.set(label, (groups.get(label) ?? 0) + 1);
  }
  return groups;
}
/** Compare the recorded verdicts with an independently computed byte requirement. */ export function releaseMatrix() {
  const file = exhibits.release.find((f)=>f.name === "matrix.csv");
  return file.text.trim().split("\n").slice(1).map((line)=>{
    const [id, span, records, amber, slate] = line.split(",").map(Number);
    return {
      id,
      span,
      records,
      amber,
      slate,
      expected: Number(records * 6 <= span)
    };
  });
}
export function replayCampaign(domain) {
  const rows = [];
  if (domain === "archive") {
    const file = exhibits.campaign.find((f)=>f.name === "campaign.csv");
    for (const line of file.text.trim().split("\n").slice(1))rows.push(line.split(",").map(Number));
  } else {
    for(let span = 0; span <= 24; span++){
      for(let count = 0; count <= 5; count++){
        const policy = admission(span, count, true);
        rows.push([
          span,
          count,
          Number(policy.before),
          Number(policy.accepted)
        ]);
      }
    }
  }
  let before = 0, after = 0;
  for (const [span, count, oldValue, newValue] of rows){
    const expected = Number(count * 6 <= span);
    before += Number(oldValue !== expected);
    after += Number(newValue !== expected);
  }
  return {
    cases: rows.length,
    before,
    after
  };
}
export function stationSegments(build) {
  const report = exhibits.station.find((e)=>e.name === build + ".txt");
  return report.text.split("\n").filter((line)=>line.startsWith("LOAD ")).map((line)=>{
    const columns = line.trim().split(/\s+/);
    return {
      offset: Number(columns[1]),
      address: Number(columns[2]),
      fileSize: Number(columns[4]),
      memorySize: Number(columns[5])
    };
  });
}
export function journalRows(side) {
  const file = exhibits.journal.find((f)=>f.name === side + ".csv");
  return file.text.trim().split("\n").slice(1).map((row)=>{
    const [id, mask, parity] = row.split(",");
    return {
      id: Number(id),
      mask,
      parity: Number(parity)
    };
  });
}
