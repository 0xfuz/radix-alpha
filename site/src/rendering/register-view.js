import { aliases } from "../simulation/register.js";
export function registerLanes(line, alias) {
  const state = line.state;
  if (state.kind !== "register") return [];
  const before = line.previousState, command = line.lastCommand;
  const action = command?.lab === "register" ? command.action : undefined;
  const range = aliases[alias];
  return Array.from({
    length: 8
  }, (_, index)=>{
    const shift = index * 8;
    const value = Number(state.value >> BigInt(shift) & 255n);
    let effect = "idle", previous;
    if (action && before?.kind === "register") {
      previous = Number(before.value >> BigInt(shift) & 255n);
      let written;
      if (action.op === "BIT") written = action.bit >> 3 === index;
      else if (action.op === "BYTE") written = action.byte === index;
      else {
        const dest = aliases[action.alias];
        written = dest.width === 32 || shift >= dest.shift && shift < dest.shift + dest.width;
      }
      if (written) effect = previous === value ? "written" : value === 0 ? "zeroed" : "modified";
    }
    return {
      index,
      value,
      effect,
      previous,
      inAlias: shift >= range.shift && shift < range.shift + range.width
    };
  });
}
