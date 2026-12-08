// Cor de status para um nível de conformidade (0-100%), usada na Bússola GISTM,
// no índice de prontidão e no mapa de calor entre estruturas.
//
// O Manual de marca só admite quatro cores de status (p. 17). Por isso a cor
// muda em faixas, e não em degradê: uma mistura entre vermelho e âmbar criaria
// um laranja que não está na paleta. As faixas seguem as do índice de
// prontidão: Crítica < 40 · Atenção < 70 · Pronta ≥ 70.

const VERDE = "#2e9e5b";
const AMBAR = "#e0a21b";
const VERMELHO = "#d2453b";
const CINZA = "#8c9aab"; // sem avaliação

const MARINHO = "#081e37";
const NEVOA = "#f4f8fc";

/** pct em [0,100]. null/undefined = sem dado. */
export function complianceColor(pct: number | null | undefined): string {
  if (pct === null || pct === undefined || Number.isNaN(pct)) return CINZA;
  if (pct >= 70) return VERDE;
  if (pct >= 40) return AMBAR;
  return VERMELHO;
}

/** Cor de texto legível sobre complianceColor(pct): névoa no vermelho, marinho nos demais. */
export function complianceTextColor(pct: number | null | undefined): string {
  return complianceColor(pct) === VERMELHO ? NEVOA : MARINHO;
}
