import type { Lang } from "@/lib/lang";
import pt from "@/locales/pt.json";
import en from "@/locales/en.json";

/**
 * Textos fixos da interface. Fonte: src/locales/{pt,en}.json.
 * `t("nav.summary")` busca no idioma escolhido; se faltar, cai no português
 * para nunca mostrar a chave crua. `scripts/check-i18n.mjs` confere que as
 * duas listas têm as mesmas chaves.
 */
type Dict = { [k: string]: string | Dict };
const DICTS: Record<Lang, Dict> = { pt, en } as Record<Lang, Dict>;

function lookup(dict: Dict, path: string): string | undefined {
  let node: string | Dict | undefined = dict;
  for (const part of path.split(".")) {
    if (!node || typeof node === "string") return undefined;
    node = node[part];
  }
  return typeof node === "string" ? node : undefined;
}

export function t(lang: Lang, key: string): string {
  return lookup(DICTS[lang], key) ?? lookup(DICTS.pt, key) ?? key;
}
