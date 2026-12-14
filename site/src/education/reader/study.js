import { studyHints } from "./study-hints.js";
export const step = (notation, en, ar)=>({
    notation,
    explanation: [
      en,
      ar
    ]
  });
export const author = (course, reference)=>(key, prerequisite, term, meaning, steps, mistake, assignment, question, answer, source = reference)=>({
      id: "learn-study-" + key,
      course,
      prerequisite: "learn-" + prerequisite,
      term,
      meaning,
      steps,
      hints: studyHints[key],
      mistake,
      assignment,
      question,
      answer,
      reference: source
    });
