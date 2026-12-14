import { studies, studyById } from "./studies.js";
import { hexBook, recordBook } from "./python-binary.js";
import { diagnostics, elfBook } from "./python-reports.js";
import { evidenceBook, toolkitBook } from "./python-toolkit.js";
import { first } from "./python-first.js";
import { values } from "./values.js";
import { logic } from "./logic.js";
import { reuse } from "./reuse.js";
import { software } from "./software.js";
import { review } from "./c-review.js";
import { control } from "./c-control.js";
import { storage } from "./c-storage.js";
import { ownership } from "./c-ownership.js";
import { cLogic } from "./c-logic.js";
import { arithmetic } from "./asm-values.js";
import { flow } from "./asm-flow.js";
import { asmMachine } from "./asm-machine.js";
import { asmStart, cStart } from "./systems.js";
import { courses } from "./syllabus.js";
import { toolById, unitById } from "../inside/catalog.js";
import { programmingById } from "../inside/fundamentals.js";
import { workshopById } from "../inside/progression.js";
export const books = [
  first,
  values,
  logic,
  reuse,
  software,
  hexBook,
  recordBook,
  elfBook,
  diagnostics,
  evidenceBook,
  toolkitBook,
  cStart,
  cLogic,
  control,
  storage,
  ownership,
  review,
  asmStart,
  asmMachine,
  arithmetic,
  flow
];
export const pages = new Map();
for (const chapter of books){
  for (const entry of [
    ...chapter.lessons,
    chapter.assessment
  ])pages.set(entry.id, {
    chapter,
    entry
  });
}
export const sequence = (course)=>Array.from(pages.values()).filter((page)=>page.chapter.course === course);
export const courseByRoute = new Map(courses.map((course)=>[
    "course-" + course.id,
    course
  ]));
export function destination(id) {
  if (!id) return undefined;
  if ([
    "manual/register",
    "manual/stack",
    "manual/heap"
  ].includes(id)) return "#" + id;
  if (studyById.has(id) || pages.has(id) || programmingById.has(id) || workshopById.has(id) || unitById.has(id) || toolById.has(id)) return "#inside/" + id;
  return undefined;
}
export function relatedTitle(id, lang) {
  const title = (programmingById.get(id) ?? workshopById.get(id) ?? unitById.get(id))?.title;
  if (title) return title[lang === "en" ? 0 : 1];
  return toolById.get(id)?.title;
}
export const readerMarks = [
  ...pages.keys(),
  ...studies.map((s)=>s.id)
].flatMap((id)=>[
    `inside.read-${id}`,
    `inside.check-${id}`
  ]);
export function normalizeAnswer(text) {
  return text.trim().replace(/[٠-٩]/g, (digit)=>String(digit.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, (digit)=>String(digit.charCodeAt(0) - 0x6f0));
}
