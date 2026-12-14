import { course, modules } from "./modules.js";
import { cases } from "./cases.js";
import { toolPages } from "./tools.js";
import { journalCase } from "./journal.js";
import { stationUnits } from "./station.js";
export { course, toolPages };
export const units = [
  ...modules,
  ...cases,
  ...stationUnits,
  journalCase
];
export const unitById = new Map(units.map((u)=>[
    u.id,
    u
  ]));
export const toolById = new Map(toolPages.map((p)=>[
    p.id,
    p
  ]));
