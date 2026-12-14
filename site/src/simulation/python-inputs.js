// Small integer domains keep traces finite. The final two numbers are presets.
export const bounds = {
  types: [
    0,
    99,
    3,
    0
  ],
  conversion: [
    0,
    999,
    7,
    42
  ],
  division: [
    0,
    40,
    17,
    20
  ],
  decisions: [
    0,
    8,
    3,
    2
  ],
  logic: [
    0,
    12,
    0,
    3
  ],
  while: [
    0,
    8,
    2,
    0
  ],
  functions: [
    0,
    20,
    2,
    7
  ],
  scope: [
    0,
    20,
    7,
    4
  ],
  masks: [
    0,
    255,
    5,
    1
  ],
  bytes: [
    0,
    255,
    2,
    1
  ],
  records: [
    0,
    8,
    3,
    2
  ],
  buffer: [
    0,
    255,
    7,
    8
  ],
  headers: [
    0,
    255,
    1,
    0
  ],
  controls: [
    0,
    255,
    8,
    7
  ]
};
export function valueFor(id, alternate, amount) {
  if (!Object.hasOwn(bounds, id)) {
    if (amount !== undefined) throw RangeError("No adjustable quantity");
    return 0;
  }
  const [min, max, a, b] = bounds[id];
  const value = amount ?? (alternate ? b : a);
  if (!Number.isInteger(value) || value < min || value > max) {
    throw RangeError("Outside model range");
  }
  return value;
}
