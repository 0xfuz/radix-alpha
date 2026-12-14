// The workstation models the accumulator family in 64-bit mode.
export const aliases = {
  RAX: {
    width: 64,
    shift: 0
  },
  EAX: {
    width: 32,
    shift: 0
  },
  AX: {
    width: 16,
    shift: 0
  },
  AH: {
    width: 8,
    shift: 8
  },
  AL: {
    width: 8,
    shift: 0
  }
};
export const initialRegister = ()=>({
    kind: "register",
    value: 0x000000000000a53cn,
    flags: {
      CF: false,
      PF: false,
      AF: false,
      ZF: false,
      SF: false,
      OF: false
    }
  });
export function unsigned(text, width) {
  if (text.length > 66 || !/^(?:0x[0-9a-f]+|0b[01]+|[0-9]+)$/i.test(text)) throw Error("number");
  const n = BigInt(text);
  if (BigInt.asUintN(width, n) !== n) throw Error("width");
  return n;
}
export function readAlias(value, alias) {
  const { width, shift } = aliases[alias];
  return BigInt.asUintN(width, value >> BigInt(shift));
}
export function registerStep(state, action) {
  if (action.op === "BIT" || action.op === "BYTE") {
    const bit = action.op === "BIT";
    const index = bit ? action.bit : action.byte;
    if (!Number.isInteger(index) || index < 0 || index >= (bit ? 64 : 8)) throw Error("range");
    if (bit) return {
      ...state,
      value: state.value ^ 1n << BigInt(index)
    };
    if (BigInt.asUintN(8, action.value) !== action.value) throw Error("width");
    const shift = BigInt(index * 8);
    return {
      ...state,
      value: state.value & ~(255n << shift) | action.value << shift
    };
  }
  const { width, shift } = aliases[action.alias];
  if (BigInt.asUintN(width, action.value) !== action.value) throw Error("width");
  if (action.op === "ADD" && width === 64 && BigInt.asUintN(64, BigInt.asIntN(32, action.value)) !== action.value) throw Error("immediate");
  const a = readAlias(state.value, action.alias);
  const sum = a + action.value;
  const result = action.op === "ADD" ? BigInt.asUintN(width, sum) : action.value;
  const mask = (1n << BigInt(width)) - 1n << BigInt(shift);
  const value = width >= 32 ? result : state.value & ~mask | result << BigInt(shift);
  if (action.op === "MOV") return {
    ...state,
    value
  };
  const sign = 1n << BigInt(width - 1);
  const ones = (result & 255n).toString(2).replaceAll("0", "").length;
  return {
    ...state,
    value,
    flags: {
      CF: sum !== result,
      PF: ones % 2 === 0,
      AF: ((a ^ action.value ^ result) & 16n) !== 0n,
      ZF: result === 0n,
      SF: !!(result & sign),
      OF: !!(~(a ^ action.value) & (a ^ result) & sign)
    }
  };
}
