"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { complianceColor } from "@/lib/compliance-color";
import type { WheelTheme } from "@/lib/report";

/**
 * Bússola GISTM no desenho do símbolo da marca (Manual de marca, p. 7–10):
 * - o anel tem 15 segmentos, um por princípio (24° cada), agrupados nos 6
 *   tópicos do GISTM, com abertura de 16° no norte e de 6° entre tópicos;
 * - cada segmento ganha a cor de status do atendimento validado;
 * - o marcador no topo é o norte, o requisito;
 * - a agulha é a operação real: o ângulo até o norte é a lacuna. Com 100% de
 *   prontidão ela aponta para o norte; quanto maior a lacuna, mais ela se
 *   afasta (até 90°).
 */

const R_OUT = 165;
const R_IN = 137;
const R_LABEL = R_OUT + 20;
const VIEW = 200;

// Tópicos I–VI: princípios que cada um agrupa (1 · 2–3 · 4–7 · 8–12 · 13–14 · 15).
const TOPICS = [
  { roman: "I", first: 1, last: 1 },
  { roman: "II", first: 2, last: 3 },
  { roman: "III", first: 4, last: 7 },
  { roman: "IV", first: 8, last: 12 },
  { roman: "V", first: 13, last: 14 },
  { roman: "VI", first: 15, last: 15 },
];

const MARINHO = "#081e37";
const MARINHO_MEDIO = "#405873";
const NEVOA_ESCURA = "#9fb3c8";
const DAMASCO_MEDIO = "#e28a5c";
const DAMASCO_PROFUNDO = "#b65e32";

// Arredonda para evitar diferença de último dígito entre servidor e navegador.
function r2(n: number) {
  return Math.round(n * 100) / 100;
}

function polar(r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: r2(r * Math.sin(rad)), y: r2(-r * Math.cos(rad)) };
}

function segment(start: number, end: number) {
  const a = polar(R_OUT, start);
  const b = polar(R_OUT, end);
  const c = polar(R_IN, end);
  const d = polar(R_IN, start);
  const large = end - start > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${R_OUT} ${R_OUT} 0 ${large} 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${R_IN} ${R_IN} 0 ${large} 0 ${d.x} ${d.y} Z`;
}

/** Ângulos do segmento do princípio n, com as aberturas do manual. */
function principleArc(n: number) {
  const start = (n - 1) * 24;
  const end = n * 24;
  const topicStart = TOPICS.some((t) => t.first === n);
  const topicEnd = TOPICS.some((t) => t.last === n);
  const gapStart = n === 1 ? 8 : topicStart ? 3 : 1;
  const gapEnd = n === 15 ? 8 : topicEnd ? 3 : 1;
  return [start + gapStart, end - gapEnd] as const;
}

export function CompassWheel({
  themes,
  installationId,
  center,
  size = 340,
  lang,
  gap,
}: {
  themes: WheelTheme[];
  installationId: string;
  /** Mostrado logo abaixo da bússola (ex.: índice de prontidão). */
  center?: ReactNode;
  size?: number;
  lang?: "pt" | "en";
  /** Lacuna de 0 a 100 (100 − prontidão). Sem valor, a agulha fica nos 24° do símbolo. */
  gap?: number;
}) {
  const router = useRouter();
  const byNumber = new Map(themes.map((t) => [t.number, t]));
  const needleDeg = gap === undefined ? 24 : r2(Math.max(0, Math.min(100, gap)) * 0.9);
  const markerTop = -(R_OUT + 4);
  const markerSide = 26;

  return (
    <div className="mx-auto flex flex-col items-center" style={{ width: size }}>
      <svg
        viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
        width={size}
        height={size}
        role="img"
        aria-label="Bússola de conformidade GISTM por princípio"
      >
        {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => {
          const theme = byNumber.get(n);
          const [a, b] = principleArc(n);
          const hasData = !!theme && theme.validatedCount > 0;
          const label = theme
            ? `Princípio ${theme.number} · ${theme.name} — ${
                hasData ? `${Math.round(theme.value)}% atendimento` : "sem avaliação"
              } (${theme.validatedCount}/${theme.requirementCount} validado(s))`
            : `Princípio ${n}`;
          return (
            <path
              key={n}
              d={segment(a, b)}
              fill={hasData ? complianceColor(theme!.value) : NEVOA_ESCURA}
              fillOpacity={hasData ? 1 : 0.45}
              className={theme ? "cursor-pointer transition-opacity hover:opacity-80" : undefined}
              onClick={
                theme
                  ? () =>
                      router.push(
                        `/instalacoes/${installationId}/requisitos?theme=${theme.id}` + (lang === "en" ? "&lang=en" : "")
                      )
                  : undefined
              }
              role={theme ? "button" : undefined}
              aria-label={label}
            >
              <title>{label}</title>
            </path>
          );
        })}

        {/* Tópicos I–VI, no meio de cada grupo de princípios. */}
        {TOPICS.map((t) => {
          const mid = ((t.first - 1) * 24 + t.last * 24) / 2;
          const p = polar(R_LABEL, mid);
          return (
            <text
              key={t.roman}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={12}
              fontWeight={500}
              fill={MARINHO_MEDIO}
            >
              {t.roman}
            </text>
          );
        })}

        {/* Marcador: o norte, o requisito. */}
        <polygon
          points={`${-markerSide / 2},${markerTop} ${markerSide / 2},${markerTop} 0,${r2(markerTop + (markerSide * Math.sqrt(3)) / 2)}`}
          fill={DAMASCO_MEDIO}
        />

        {/* Agulha: a operação real. Luz só na metade norte. */}
        <g transform={`rotate(${needleDeg}) scale(2.4)`}>
          <polygon points="0,-44 -12,0 0,0" fill={DAMASCO_MEDIO} />
          <polygon points="0,-44 12,0 0,0" fill={DAMASCO_PROFUNDO} />
          <polygon points="-12,0 0,44 12,0" fill={MARINHO} />
        </g>
      </svg>
      {center && <div className="mt-2">{center}</div>}
    </div>
  );
}
