import { foundationalTerms } from "./glossary.js";
import { books } from "./catalog.js";
import { courses } from "./syllabus.js";
import { studies, studyById } from "./studies.js";
export const studyTitles = new Map(courses.flatMap((course)=>course.chapters.flatMap((ch)=>ch.topics.flatMap((topic)=>topic.lessons.filter((e)=>e.route && studyById.has(e.route)).map((e)=>[
          e.route,
          e.title
        ])))));
export const practiceLessons = books.flatMap((ch)=>ch.lessons.map((lesson)=>({
      course: ch.course,
      lesson
    })));
export const glossaryTitle = [
  "Technical glossary",
  "المعجم التقني"
];
export const practiceTitle = [
  "Practice center",
  "مركز التمارين"
];
export const referenceTitle = [
  "Language reference",
  "مرجع اللغة"
];
export const languageNames = {
  python: "Python",
  c: "C",
  assembly: "x86-64"
};
export const practiceId = (lessonId)=>"course-practice-" + lessonId;
const caseTerms = studies.map((study)=>({
    id: study.id,
    course: study.course,
    title: study.term,
    description: study.meaning,
    terms: [
      ...studyTitles.get(study.id),
      ...study.steps.map((s)=>s.notation)
    ].join(" ")
  }));
export const glossary = [
  ...foundationalTerms,
  ...caseTerms
];
export const lessonIndex = practiceLessons.map(({ course, lesson })=>({
    id: lesson.id,
    course,
    title: lesson.title,
    description: lesson.syntax,
    terms: lesson.frames[0].source
  }));
export function referenceCourse(id) {
  return courses.find((course)=>"course-reference-" + course.id === id)?.id;
}
export function resourceTitle(id) {
  if (id === "course-glossary") return glossaryTitle;
  if (id === "course-practice") return practiceTitle;
  const course = referenceCourse(id);
  if (course) return [
    languageNames[course] + " reference",
    "مرجع " + languageNames[course]
  ];
  return studyTitles.get(id) ?? (id.startsWith("course-practice-") ? practiceLessons.find((p)=>practiceId(p.lesson.id) === id)?.lesson.title : undefined);
}
const fold = (s)=>s.normalize("NFKD").toLowerCase().replace(/\p{M}|ـ/gu, "").replace(/[ى]/g, "ي");
export function searchResources(id, query) {
  const course = referenceCourse(id);
  const entries = id === "course-glossary" ? glossary : id === "course-practice" ? lessonIndex : course ? [
    ...caseTerms,
    ...lessonIndex
  ].filter((e)=>e.course === course) : [];
  const words = fold(query.trim()).split(/\s+/u).filter(Boolean);
  return entries.filter((e)=>{
    const haystack = fold([
      languageNames[e.course],
      ...e.title,
      ...e.description,
      e.terms
    ].join(" "));
    return words.every((w)=>haystack.includes(w));
  });
}
export function readingPath(course) {
  const rows = [];
  for (const chapter of books.filter((ch)=>ch.course === course)){
    for (const lesson of chapter.lessons){
      rows.push({
        chapterId: chapter.id,
        entry: lesson,
        kind: "lesson"
      });
      for (const study of studies.filter((s)=>s.prerequisite === lesson.id)){
        rows.push({
          chapterId: chapter.id,
          entry: {
            id: study.id,
            title: studyTitles.get(study.id)
          },
          kind: "case"
        });
      }
    }
    rows.push({
      chapterId: chapter.id,
      entry: chapter.assessment,
      kind: "project"
    });
  }
  return rows;
}
