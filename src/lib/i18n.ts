import type { Lang } from "@/lib/lang";

/**
 * Textos fixos da interface em PT e EN. Chaves em português-neutro (snake do domínio).
 * Quando faltar uma chave em EN, cai no PT para nunca mostrar a chave crua.
 */
const DICT = {
  nav_summary: { pt: "Sumário", en: "Summary" },
  nav_analysis: { pt: "Análise", en: "Analysis" },
  nav_action_plans: { pt: "Planos de ação", en: "Action plans" },
  nav_documents: { pt: "Documentação", en: "Documents" },
  nav_report: { pt: "Relatório", en: "Report" },
  nav_disclosure: { pt: "Divulgação", en: "Disclosure" },
  nav_standards: { pt: "Normas e prazos", en: "Standards & deadlines" },
  nav_structure: { pt: "Dados da estrutura", en: "Structure data" },
  nav_all_structures: { pt: "Todas as estruturas", en: "All structures" },
  nav_logout: { pt: "Sair", en: "Sign out" },
  nav_lang_label: { pt: "Idioma do conteúdo GISTM", en: "GISTM content language" },
} as const;

export type I18nKey = keyof typeof DICT;

export function tr(lang: Lang, key: I18nKey): string {
  const entry = DICT[key];
  return lang === "en" ? entry.en : entry.pt;
}
