import { assemblyStudies } from "./study-assembly.js";
import { cStudies } from "./study-c.js";
import { pythonStudies } from "./study-python.js";
export const studies = [
  ...pythonStudies,
  ...cStudies,
  ...assemblyStudies
];
export const studyById = new Map(studies.map((s)=>[
    s.id,
    s
  ]));
