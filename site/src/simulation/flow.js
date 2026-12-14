// RFL1 is an inert table of byte values, never executable code.
export const stop = 255;
export function parseFlow(bytes) {
  const [a, b, c, d, rows, row, bank, count] = bytes;
  if (bytes.length < 8 || a !== 82 || b !== 70 || c !== 76 || d !== 49 || rows < 1 || rows > 32 || row >= rows || bank > 1 || count !== 2 && count !== 3 || bytes.length !== 8 + count * rows * 4) throw Error("RFL1 header");
  const tables = [];
  for(let table = 0; table < count; table++){
    const start = 8 + 4 * rows * table;
    const data = bytes.slice(start, start + 4 * rows);
    for(let i = 0; i < data.length; i += 4){
      if (data[i] >= rows && data[i] !== stop || data[i + 1] >= rows && data[i + 1] !== stop || data[i + 2] > 1) {
        throw Error("RFL1 record");
      }
    }
    tables.push(data);
  }
  return {
    entry: {
      row,
      bank: bank
    },
    rows,
    tables
  };
}
export function traceFlow(packet, table, start = packet.entry) {
  const bytes = packet.tables[table];
  if (!bytes || !Number.isInteger(start.row) || start.row < 0 || start.row >= packet.rows || start.bank !== 0 && start.bank !== 1) throw Error("Invalid start");
  const visits = [];
  const first = new Map();
  let cursor = start, sum = 0;
  while(cursor){
    const row = cursor.row, bank = cursor.bank;
    const key = 2 * row + bank;
    const prior = first.get(key);
    if (prior !== undefined) return {
      visits,
      repeat: prior,
      sum
    };
    first.set(key, visits.length);
    const base = row * 4, toggle = bytes[base + 2], value = bytes[base + 3];
    const target = bytes[base + bank];
    const next = target === stop ? null : {
      row: target,
      bank: bank ^ toggle
    };
    sum += value;
    visits.push({
      row,
      bank,
      offset: 8 + table * packet.rows * 4 + base + bank,
      toggle,
      value,
      sum,
      next
    });
    cursor = next;
  }
  return {
    visits,
    repeat: null,
    sum
  };
}
