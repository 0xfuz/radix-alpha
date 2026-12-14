import { workshop } from "./construction.js";
const standard = "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf";
export const cLesson = (spec)=>workshop({
    mode: "c-folded",
    reference: standard,
    ...spec
  });
