import { traceFlow } from "../simulation/flow.js";
export const fields = [
  "repeatRow",
  "bank",
  "period",
  "candidate",
  "offset",
  "total",
  "cycles"
];
export function loopingStarts(packet, table) {
  let cycles = 0;
  for(let row = 0; row < packet.rows; row++){
    for (const bank of [
      0,
      1
    ]){
      if (traceFlow(packet, table, {
        row,
        bank
      }).repeat !== null) cycles++;
    }
  }
  return cycles;
}
function number(input) {
  const s = (input ?? "").trim().replace(/[٠-٩]/g, (d)=>String(d.charCodeAt(0) - 1632));
  return /^\d{1,5}$/.test(s) ? Number(s) : NaN;
}
// Check the learner's selected revision against the bytes. No stored answer tuples.
export function verifyFlow(packet, exercise, answer) {
  const original = traceFlow(packet, 0);
  if (original.repeat === null) return false;
  const repeated = original.visits[original.repeat];
  if (number(answer.repeatRow) !== repeated.row || number(answer.bank) !== repeated.bank || number(answer.period) !== original.visits.length - original.repeat) return false;
  const choice = exercise === "beacon" ? 1 : answer.candidate === "A" ? 1 : answer.candidate === "B" ? 2 : 0;
  if (!choice || !packet.tables[choice]) return false;
  const revision = traceFlow(packet, choice);
  if (revision.repeat !== null || number(answer.total) !== revision.sum) {
    return false;
  }
  const firstChange = revision.visits.find((v, i)=>{
    const before = original.visits[i];
    return before && packet.tables[0][before.offset - 8] !== packet.tables[choice][before.offset - 8];
  });
  if (!firstChange || number(answer.offset) !== firstChange.offset) {
    return false;
  }
  if (exercise === "harbor") {
    return loopingStarts(packet, choice) === 0 && number(answer.cycles) === loopingStarts(packet, 3 - choice);
  }
  // A premature stop loses measurements, even if the sample appears to finish.
  return original.visits.length === revision.visits.length && original.visits.every((v, i)=>{
    const other = revision.visits[i];
    return v.row === other.row && v.bank === other.bank && v.value === other.value;
  });
}
