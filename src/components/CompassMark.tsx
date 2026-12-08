// Símbolo e assinatura do GISTM Compass, desenhados a partir da construção
// geométrica do Manual de marca v1.0 (dez/2026):
// - anel de raio 44 un. e traço 3,712, com seis arcos (um por tópico do GISTM,
//   24° por princípio), abertura de 16° no norte e de 6° entre tópicos;
// - marcador no topo, tangente ao contorno externo do anel;
// - agulha em escala 0,72 girada 24° no sentido horário (a "lacuna"), com luz
//   em duas faces só na metade norte.
// Não girar, não alinhar a agulha ao norte e não usar cores de status aqui.

const R = 44;
const STROKE = 3.712;
const OUTER = R + STROKE / 2;

// Fronteiras dos tópicos I–VI, em graus a partir do norte (sentido horário).
const TOPIC_EDGES = [0, 24, 72, 168, 288, 336, 360];

function point(deg: number, r = R) {
  const rad = (deg * Math.PI) / 180;
  return `${(r * Math.sin(rad)).toFixed(3)} ${(-r * Math.cos(rad)).toFixed(3)}`;
}

const RING_PATHS = TOPIC_EDGES.slice(0, -1).map((start, i) => {
  const end = TOPIC_EDGES[i + 1];
  const from = start + (start === 0 ? 8 : 3);
  const to = end - (end === 360 ? 8 : 3);
  const large = to - from > 180 ? 1 : 0;
  return `M ${point(from)} A ${R} ${R} 0 ${large} 1 ${point(to)}`;
});

const MARKER_SIDE = 10.4;
const MARKER_POINTS = [
  `${-MARKER_SIDE / 2},${-OUTER}`,
  `${MARKER_SIDE / 2},${-OUTER}`,
  `0,${(-OUTER + (MARKER_SIDE * Math.sqrt(3)) / 2).toFixed(3)}`,
].join(" ");

export const BRAND = {
  marinho: "#081E37",
  marinhoMedio: "#405873",
  nevoa: "#F4F8FC",
  nevoaEscura: "#9FB3C8",
  damasco: "#EE9466",
  damascoProfundo: "#B65E32",
  damascoMedio: "#E28A5C",
  damascoClaro: "#FFC4A1",
} as const;

export type BrandTone = "light" | "dark" | "tint";

// "light" = aplicação sobre fundo claro; "dark" = sobre fundo marinho.
const TONES: Record<Exclude<BrandTone, "tint">, { ring: string; marker: string; faceLight: string; faceDeep: string; south: string; gistm: string; compass: string }> = {
  light: {
    ring: BRAND.marinho,
    marker: BRAND.damascoMedio,
    faceLight: BRAND.damascoMedio,
    faceDeep: BRAND.damascoProfundo,
    south: BRAND.marinho,
    gistm: BRAND.damascoProfundo,
    compass: BRAND.marinho,
  },
  dark: {
    ring: BRAND.nevoa,
    marker: BRAND.damasco,
    faceLight: BRAND.damascoClaro,
    faceDeep: BRAND.damasco,
    south: BRAND.nevoa,
    gistm: BRAND.damasco,
    compass: BRAND.nevoa,
  },
};

function Symbol({ tone }: { tone: BrandTone }) {
  if (tone === "tint") {
    // Versão em retícula (uma cor): faces do norte em 50% e 75%.
    return (
      <g>
        {RING_PATHS.map((d) => (
          <path key={d} d={d} fill="none" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="butt" />
        ))}
        <polygon points={MARKER_POINTS} fill="currentColor" />
        <g transform="rotate(24) scale(0.72)">
          <polygon points="0,-44 -12,0 0,0" fill="currentColor" fillOpacity={0.5} />
          <polygon points="0,-44 12,0 0,0" fill="currentColor" fillOpacity={0.75} />
          <polygon points="-12,0 0,44 12,0" fill="currentColor" />
        </g>
      </g>
    );
  }
  const c = TONES[tone];
  return (
    <g>
      {RING_PATHS.map((d) => (
        <path key={d} d={d} fill="none" stroke={c.ring} strokeWidth={STROKE} strokeLinecap="butt" />
      ))}
      <polygon points={MARKER_POINTS} fill={c.marker} />
      <g transform="rotate(24) scale(0.72)">
        <polygon points="0,-44 -12,0 0,0" fill={c.faceLight} />
        <polygon points="0,-44 12,0 0,0" fill={c.faceDeep} />
        <polygon points="-12,0 0,44 12,0" fill={c.south} />
      </g>
    </g>
  );
}

/** Símbolo isolado. Mínimo em tela: 16 px. */
export function CompassMark({
  size = 24,
  tone = "light",
  className,
  title,
}: {
  size?: number;
  tone?: BrandTone;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={`${-OUTER} ${-OUTER} ${OUTER * 2} ${OUTER * 2}`}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <Symbol tone={tone} />
    </svg>
  );
}

// Módulo m = diâmetro do anel ÷ 8. Altura de versal da IBM Plex Sans ≈ 0,698 em.
const M = (2 * R) / 8;
const CAP = 0.698;
const FONT = "var(--font-body-src), 'IBM Plex Sans', system-ui, sans-serif";

/**
 * Assinatura horizontal: texto a 2m do anel, bloco de 4m centrado no eixo.
 * GISTM com versal de 1m e espaçamento de 12%; Compass com versal de 2m.
 * Mínimo em tela: anel de 45 px (height ≥ 47).
 */
export function BrandSignature({
  height = 48,
  tone = "light",
  layout = "horizontal",
  className,
}: {
  height?: number;
  tone?: BrandTone;
  layout?: "horizontal" | "vertical";
  className?: string;
}) {
  const c = TONES[tone === "tint" ? "light" : tone];

  if (layout === "vertical") {
    // Largura de Compass = diâmetro do anel; u = versal de Compass ÷ 2.
    // "Compass" em Plex Sans 500 tem ≈ 3,9 em de largura.
    const compassSize = (2 * R) / 3.9;
    const u = (compassSize * CAP) / 2;
    const gistmTop = OUTER + 2 * u;
    const compassTop = gistmTop + 2 * u;
    const bottom = compassTop + 2 * u;
    // Folga para a descendente do "p".
    const vbH = bottom + OUTER + compassSize * 0.25;
    const width = (height * (OUTER * 2)) / vbH;
    return (
      <svg
        width={width}
        height={height}
        viewBox={`${-OUTER} ${-OUTER} ${OUTER * 2} ${vbH}`}
        className={className}
        role="img"
        aria-label="GISTM Compass"
      >
        <Symbol tone={tone} />
        <text x={0} y={gistmTop + u} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={u / CAP} letterSpacing={`${0.12 * (u / CAP)}`} fill={c.gistm}>
          GISTM
        </text>
        <text x={0} y={bottom} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={compassSize} textLength={2 * R} lengthAdjust="spacingAndGlyphs" fill={c.compass}>
          Compass
        </text>
      </svg>
    );
  }

  const textX = OUTER + 2 * M;
  const gistmSize = M / CAP;
  const compassSize = (2 * M) / CAP;
  // "Compass" em Plex Sans 500 ≈ 4,3 em de largura.
  const vbW = textX + compassSize * 4.3 + OUTER;
  const vbH = OUTER * 2;
  const width = (height * vbW) / vbH;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`${-OUTER} ${-OUTER} ${vbW} ${vbH}`}
      className={className}
      role="img"
      aria-label="GISTM Compass"
    >
      <Symbol tone={tone} />
      <text x={textX} y={-M} fontFamily={FONT} fontWeight={500} fontSize={gistmSize} letterSpacing={`${0.12 * gistmSize}`} fill={c.gistm}>
        GISTM
      </text>
      <text x={textX - compassSize * 0.04} y={2 * M} fontFamily={FONT} fontWeight={500} fontSize={compassSize} fill={c.compass}>
        Compass
      </text>
    </svg>
  );
}

/**
 * Grafismo "hemisfério norte": símbolo em retícula, tom sobre tom em marinho
 * médio, com diâmetro de 2× o lado menor do quadro e centro na borda inferior
 * a 70% da largura. Para capas e aberturas — o pai precisa de
 * `relative overflow-hidden`.
 */
export function NorthHemisphere({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`${-OUTER} ${-OUTER} ${OUTER * 2} ${OUTER * 2}`}
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{
        position: "absolute",
        left: "70%",
        bottom: 0,
        height: "200%",
        aspectRatio: "1 / 1",
        transform: "translate(-50%, 50%)",
        color: BRAND.marinhoMedio,
        pointerEvents: "none",
      }}
    >
      <Symbol tone="tint" />
    </svg>
  );
}

/** Frase da marca (Manual, p. 4). Sempre em inglês, como no manual. */
export const BRAND_TAGLINE = "Your True North for Conformance";

export function BrandTagline({ tone = "light", className }: { tone?: BrandTone; className?: string }) {
  return (
    <p
      className={className}
      style={{
        color: tone === "dark" ? BRAND.damasco : BRAND.damascoProfundo,
        fontSize: "var(--text-small)",
        fontWeight: 500,
        letterSpacing: "0.04em",
      }}
    >
      {BRAND_TAGLINE}
    </p>
  );
}
