export function exportReport(report, verified) {
  return [
    "RADIX / RDX1",
    "Evidence fields verified: " + (verified ? "yes" : "no"),
    "Observation",
    report.observation,
    "Hypothesis",
    report.hypothesis,
    "Verification",
    report.verification
  ].join("\n\n");
}
