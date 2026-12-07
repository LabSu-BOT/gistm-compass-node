// Interpolação de cor contínua entre os três tons de status já usados no
// resto da plataforma (crítico → atenção → bom), para qualquer visual que
// precise expressar "nível de conformidade" como gradiente (0-100%) em vez
// de categorias discretas — a Bússola GISTM e o mapa de calor de instalações.

// Cores de status do Manual de marca (p. 17).
const CRITICAL = { r: 0xd2, g: 0x45, b: 0x3b }; // #d2453b — vermelho
const WARNING = { r: 0xe0, g: 0xa2, b: 0x1b }; // #e0a21b — âmbar
const GOOD = { r: 0x2e, g: 0x9e, b: 0x5b }; // #2e9e5b — verde
const MUTED = "#8c9aab"; // cinza — sem avaliação

function mix(a: typeof CRITICAL, b: typeof CRITICAL, t: number) {
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** pct em [0,100]. null/undefined = sem dado (cinza neutro). */
export function complianceColor(pct: number | null | undefined): string {
  if (pct === null || pct === undefined || Number.isNaN(pct)) return MUTED;
  const clamped = Math.max(0, Math.min(100, pct));
  if (clamped <= 50) return mix(CRITICAL, WARNING, clamped / 50);
  return mix(WARNING, GOOD, (clamped - 50) / 50);
}

/** Cor de texto legível (AA) sobre complianceColor(pct). */
export function complianceTextColor(pct: number | null | undefined): string {
  if (pct === null || pct === undefined || Number.isNaN(pct)) return "#081e37";
  const hex = complianceColor(pct).slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Branco só quando o contraste com branco vence o contraste com marinho.
  return 1.05 / (lum + 0.05) >= (lum + 0.05) / 0.0627 ? "#ffffff" : "#081e37";
}
