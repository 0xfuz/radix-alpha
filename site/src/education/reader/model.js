export const pair = (en, ar)=>[
    en,
    ar
  ];
export const frame = (source, result, en, ar, stdin)=>({
    source,
    result,
    note: [
      en,
      ar
    ],
    stdin
  });
/** Keep narrative, trace, repair, practice and transfer evidence together when authoring. */ export function lesson(id, title, minutes, concept, syntax, frames, fault, diagnosis, task, starter, referenceSolution, expected, hints, question, answer, why, reference) {
  return {
    id: "learn-" + id,
    title,
    minutes,
    concept,
    syntax,
    frames,
    fault,
    diagnosis,
    task,
    starter,
    referenceSolution,
    expected,
    hints,
    question,
    answer,
    why,
    reference
  };
}
