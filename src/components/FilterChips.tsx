import Link from "next/link";
import clsx from "clsx";
import { SlidersHorizontal, X } from "lucide-react";

/**
 * Filtros em "chips" que se acumulam (itens 14, 17, 24 e 27).
 *
 * Cada grupo é um parâmetro da URL que aceita vários valores
 * (ex.: ?p=1&p=4&crit=ALTA). Clicar num chip liga/desliga só aquele valor e
 * preserva todos os outros filtros, então as combinações são cumulativas.
 * Tudo é link comum, funciona sem JavaScript e pode ser compartilhado.
 */

export type SearchParamsRecord = Record<string, string | string[] | undefined>;

export function paramValues(params: SearchParamsRecord, key: string): string[] {
  const v = params[key];
  if (v === undefined) return [];
  return (Array.isArray(v) ? v : [v]).filter((x) => x !== "");
}

function toQuery(params: SearchParamsRecord): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    for (const item of Array.isArray(v) ? v : [v]) {
      if (item !== "") qs.append(k, item);
    }
  }
  const s = qs.toString();
  return s ? `?${s}` : "?";
}

export function hrefToggling(params: SearchParamsRecord, key: string, value: string): string {
  const current = paramValues(params, key);
  const next = current.includes(value) ? current.filter((x) => x !== value) : [...current, value];
  return toQuery({ ...params, [key]: next });
}

export function hrefWithout(params: SearchParamsRecord, keys: string[]): string {
  const copy: SearchParamsRecord = { ...params };
  for (const k of keys) delete copy[k];
  return toQuery(copy);
}

export interface ChipOption {
  value: string;
  label: string;
  /** Cor do ponto à esquerda (classe Tailwind de fundo). */
  dot?: string;
  count?: number;
  title?: string;
}

export function FilterGroup({
  label,
  paramKey,
  options,
  params,
  info,
}: {
  label: string;
  paramKey: string;
  options: ChipOption[];
  params: SearchParamsRecord;
  info?: React.ReactNode;
}) {
  const selected = paramValues(params, paramKey);
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {label && (
        <span className="mr-1 flex items-center gap-1 text-xs font-medium text-mineral-500">
          {label}
          {info}
        </span>
      )}
      {options.map((o) => {
        const on = selected.includes(o.value);
        return (
          <Link
            key={o.value}
            href={hrefToggling(params, paramKey, o.value)}
            scroll={false}
            title={o.title}
            aria-pressed={on}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
              on
                ? "border-brand-800 bg-brand-800 text-white"
                : "border-mineral-200 bg-white text-mineral-700 hover:border-brand-300 hover:bg-brand-50"
            )}
          >
            {o.dot && <span className={clsx("h-2 w-2 rounded-full", o.dot, on && "ring-1 ring-white")} />}
            {o.label}
            {o.count !== undefined && (
              <span className={clsx("tabular-nums", on ? "text-white/80" : "text-mineral-400")}>{o.count}</span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export function ClearFilters({
  params,
  keys,
}: {
  params: SearchParamsRecord;
  keys: string[];
}) {
  const active = keys.some((k) => paramValues(params, k).length > 0);
  if (!active) return null;
  return (
    <Link
      href={hrefWithout(params, keys)}
      scroll={false}
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-mineral-500 hover:bg-mineral-100 hover:text-mineral-800"
    >
      <X size={12} />
      Limpar filtros
    </Link>
  );
}

/**
 * Filtros secundários recolhidos num menu "Filtros", para a barra de busca
 * ficar numa linha só. O botão mostra quantos filtros estão ativos. Sem
 * JavaScript: é um <details> comum.
 */
export function FilterPanel({
  params,
  keys,
  children,
}: {
  params: SearchParamsRecord;
  /** Parâmetros controlados dentro do painel (para contar os ativos). */
  keys: string[];
  children: React.ReactNode;
}) {
  const active = keys.reduce((n, k) => n + paramValues(params, k).length, 0);
  return (
    <details className="relative">
      <summary
        className={clsx(
          "inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors [&::-webkit-details-marker]:hidden",
          active > 0
            ? "border-brand-800 bg-brand-800 text-white"
            : "border-mineral-200 bg-white text-mineral-700 hover:border-brand-300"
        )}
      >
        <SlidersHorizontal size={13} />
        Filtros
        {active > 0 && <span className="tabular-nums text-white/80">{active}</span>}
      </summary>
      <div className="absolute right-0 top-full z-30 mt-2 w-[min(40rem,calc(100vw-2rem))] space-y-4 rounded-2xl border border-mineral-200 bg-white p-4 shadow-[var(--shadow-float)]">
        {children}
      </div>
    </details>
  );
}
