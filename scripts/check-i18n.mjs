// Confere se pt.json e en.json têm exatamente as mesmas chaves.
import { readFileSync } from "node:fs";

const load = (f) => JSON.parse(readFileSync(new URL(`../src/locales/${f}`, import.meta.url), "utf8"));
const flat = (o, p = "") =>
  Object.entries(o).flatMap(([k, v]) => (typeof v === "string" ? [p + k] : flat(v, p + k + ".")));

const pt = new Set(flat(load("pt.json")));
const en = new Set(flat(load("en.json")));
const onlyPt = [...pt].filter((k) => !en.has(k));
const onlyEn = [...en].filter((k) => !pt.has(k));
if (onlyPt.length || onlyEn.length) {
  console.error("Chaves faltando no inglês:", onlyPt, "\nChaves faltando no português:", onlyEn);
  process.exit(1);
}
console.log(`i18n OK: ${pt.size} chaves em cada idioma`);
