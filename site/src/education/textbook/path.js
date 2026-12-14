import { readingPath } from "../reader/resources.js";
import { books } from "../reader/catalog.js";
import { studyById } from "../reader/studies.js";
import { p } from "./content.js";
export const stages = [
  p("Computer fundamentals", "أساسيات الحاسوب"),
  p("Programming concepts", "مفاهيم البرمجة"),
  p("Programming logic", "منطق البرمجة"),
  p("Language fundamentals", "أساسيات اللغة"),
  p("Independent programming", "البرمجة المستقلة"),
  p("System and binary programming", "برمجة الأنظمة والملفات الثنائية"),
  p("Security research programming", "البرمجة للبحث الأمني"),
  p("Research tool development", "تطوير أدوات البحث")
];
const chapterStage = {
  "first-program": 0,
  values: 1,
  logic: 2,
  reuse: 3,
  software: 4,
  "py-hex-study": 5,
  "py-record-study": 5,
  "py-elf-study": 5,
  "py-diagnostic-study": 6,
  "py-evidence-study": 6,
  "py-toolkit-study": 7,
  "c-translation": 0,
  "c-logic": 2,
  "c-control": 3,
  "c-storage": 5,
  "c-ownership": 5,
  "c-review": 6,
  "asm-representation": 0,
  "asm-machine": 1,
  "asm-arithmetic": 3,
  "asm-flow": 5
};
const exceptions = {
  "learn-c-local": 1,
  "learn-c-main": 1,
  "learn-asm-jump": 2,
  "learn-asm-repeat": 2
};
export function learningMap(course) {
  const path = readingPath(course);
  return stages.map((title, i)=>({
      title,
      chapters: books.filter((b)=>b.course === course).map((ch)=>({
          chapter: ch.title,
          items: path.filter((row)=>{
            if (row.chapterId !== ch.id) return false;
            const source = studyById.get(row.entry.id)?.prerequisite ?? row.entry.id;
            const level = row.kind === "project" ? ch.assessment.toolpack ? 7 : Math.max(4, chapterStage[ch.id]) : exceptions[source] ?? chapterStage[ch.id];
            return level === i;
          })
        })).filter((ch)=>ch.items.length)
    })).filter((s)=>s.chapters.length);
}
