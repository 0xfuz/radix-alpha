export function example(title, source, output, explanation, ...notes) {
  return {
    title,
    source,
    output,
    explanation,
    notes
  };
}
export function lesson({ explain, examples, hint, ...r }) {
  return {
    ...r,
    sections: [
      {
        title: r.term,
        paragraphs: [
          r.definition,
          ...explain
        ]
      }
    ],
    examples: examples.map((v, i)=>({
        ...v,
        file: r.id + (i ? "-practice" : "") + ".py"
      })),
    help: [
      hint,
      r.summary
    ]
  };
}
