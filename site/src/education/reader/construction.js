export function example(lines, result, note) {
  return {
    source: lines.map((l)=>l[0]).join("\n"),
    annotations: lines.map((l)=>[
        l[1],
        l[2]
      ]),
    result,
    note
  };
}
export function study(body, result, note, preamble = []) {
  return example([
    ...preamble,
    [
      "int study(void) {",
      "Define the no-argument function whose integer result the compiler will inspect.",
      "عرّف الدالة التي لا تتلقّى وسائط وتعيد عدداً صحيحاً لنفحصه في ناتج المترجم."
    ],
    ...body.map(([code, en, ar])=>[
        "    " + code,
        en,
        ar
      ]),
    [
      "}",
      "End the function body here.",
      "هنا ينتهي جسم الدالة."
    ]
  ], result, note);
}
export function workshop({ build, ...text }) {
  const solution = build(2);
  return {
    ...text,
    id: "learn-" + text.id,
    frames: [
      build(0),
      build(1)
    ],
    referenceSolution: solution.source,
    expected: solution.result
  };
}
