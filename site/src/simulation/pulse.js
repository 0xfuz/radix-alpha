// Semantic states for the fixed Daybreak source. No ELF execution or simulated addresses.
export const bright = {
  low: 44,
  high: 1,
  step: 0
};
export function meterState({ low, high, step }) {
  if (![
    low,
    high,
    step
  ].every(Number.isInteger) || low < 0 || low > 255 || high < 0 || high > 255 || step < 0 || step > 2) throw RangeError("meter");
  const reading = high * 256 + low;
  const branches = [
    true,
    false
  ].map((original)=>{
    const dropped = original && step >= 1;
    const value = dropped ? reading % 256 : reading;
    const label = step < 2 ? null : value > 200 ? "HIGH" : "NORMAL";
    return {
      dropped,
      value,
      label
    };
  });
  return {
    reading,
    branches
  };
}
