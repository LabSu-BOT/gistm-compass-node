import Link from "next/link";
import { redirect } from "next/navigation";
import clsx from "clsx";
import { ArrowLeft, Search, X } from "lucide-react";
import { auth } from "@/auth";
import { resolveLang } from "@/lib/lang";
import { shortTitle, shortPrinciple } from "@/lib/short-titles";
import { LangSwitcher } from "@/components/LangSwitcher";
import { BrandSignature, CompassMark, NorthHemisphere, BRAND_TAGLINE } from "@/components/CompassMark";
import { PageBody, EmptyState } from "@/components/ui";
import { TOPICS, THEMES, REQUIREMENTS } from "../../../prisma/gistm-content";

export const dynamic = "force-dynamic";

// Cores da marca (manual): Marinho, Marinho médio, Névoa escura, Damasco.
const MARINHO = "#081e37";
const MARINHO_MEDIO = "#405873";
const NEVOA_ESCURA = "#9fb3c8";
const DAMASCO = "#ee9466";

/**
 * Consulta GISTM: referência do padrão para a equipe pesquisar. A seção
 * transversal à esquerda é o próprio filtro: cada camada é um tópico.
 * Tudo vem por querystring (t, p, q), então os links são compartilháveis.
 */
export default async function ConsultaGistmPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string; p?: string; q?: string; lang?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const sp = await searchParams;
  const lang = await resolveLang(sp.lang);
  const en = lang === "en";

  const topicNum = Number(sp.t) || 0;
  const principleNum = Number(sp.p) || 0;
  const q = (sp.q ?? "").trim();
  const qLower = q.toLowerCase();

  const themeById = new Map(THEMES.map((t) => [t.number, t]));
  const activeTopic = TOPICS.find((t) => t.number === topicNum);
  const activeTheme = themeById.get(principleNum);

  const results = REQUIREMENTS.filter((r) => {
    const theme = themeById.get(r.themeNumber);
    if (!theme) return false;
    if (topicNum && theme.topicNumber !== topicNum) return false;
    if (principleNum && r.themeNumber !== principleNum) return false;
    if (qLower) {
      const hay = `${r.code} ${r.description} ${r.descriptionEn} ${shortTitle(r.code, "", "pt")} ${shortTitle(r.code, "", "en")}`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  // Agrupa por princípio, mantendo a ordem do padrão.
  const groups = THEMES.filter((t) => !principleNum || t.number === principleNum)
    .filter((t) => !topicNum || t.topicNumber === topicNum)
    .map((theme) => ({ theme, items: results.filter((r) => r.themeNumber === theme.number) }))
    .filter((g) => g.items.length > 0);

  const href = (params: { t?: number; p?: number; q?: string }) => {
    const qs = new URLSearchParams();
    if (params.t) qs.set("t", String(params.t));
    if (params.p) qs.set("p", String(params.p));
    if (params.q) qs.set("q", params.q);
    if (en) qs.set("lang", "en");
    const s = qs.toString();
    return s ? `/consulta-gistm?${s}` : "/consulta-gistm";
  };

  const principlesOfTopic = THEMES.filter((t) => !topicNum || t.topicNumber === topicNum);

  // Seção transversal: uma camada por tópico, de cima (I) para baixo (VI).
  const LAYER_H = 46;
  const LAYER_GAP = 6;
  const TOP = 28;
  const layers = TOPICS.map((t, i) => {
    const y = TOP + i * (LAYER_H + LAYER_GAP);
    const selected = t.number === topicNum;
    const romans = ["I", "II", "III", "IV", "V", "VI"];
    return { t, y, selected, roman: romans[i] };
  });

  return (
    <div className="flex min-h-screen min-w-0 flex-col">
      <header className="sticky top-0 z-40 bg-brand-800 text-mineral-100 print:hidden">
        <div className="content-shell flex h-14 items-center gap-4">
          <Link href="/instalacoes" className="flex shrink-0 items-center gap-2" title={en ? "All structures" : "Todas as estruturas"}>
            <BrandSignature tone="dark" height={40} className="hidden sm:block" />
            <CompassMark tone="dark" size={30} className="sm:hidden" title="GISTM Compass" />
          </Link>
          <span className="hidden h-6 w-px bg-brand-700 sm:block" aria-hidden />
          <p className="min-w-0 flex-1 truncate text-sm font-medium text-white">
            {en ? "GISTM reference" : "Consulta GISTM"}
          </p>
          <div className="ml-auto flex items-center gap-2">
            <LangSwitcher lang={lang} />
            <Link
              href="/instalacoes"
              className="hidden items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-mineral-300 hover:bg-brand-700 hover:text-white md:flex"
            >
              <ArrowLeft size={13} />
              {en ? "All structures" : "Todas as estruturas"}
            </Link>
          </div>
        </div>
      </header>

      {/* Cabeçalho marinho com a busca, no mesmo tom das telas de entrada. */}
      <section className="relative overflow-hidden bg-brand-800 px-6 pb-10 pt-10 text-white">
        <div className="pointer-events-none absolute -bottom-24 -right-24 aspect-square w-[420px] opacity-20" aria-hidden>
          <NorthHemisphere />
        </div>
        <div className="content-shell relative">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent-300">
            {en ? "Global Industry Standard on Tailings Management" : "Padrão Global da Indústria para a Gestão de Rejeitos"}
          </p>
          <h1 className="mt-2 text-[2rem] font-medium leading-tight text-white md:text-[2.5rem]">
            {en ? "77 requirements, searchable by layer" : "77 requisitos, pesquisáveis por camada"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-brand-300">
            {en
              ? "Pick a layer of the cross-section to filter by topic, or search by code, title or text. Full texts open on each card."
              : "Escolha uma camada da seção transversal para filtrar por tópico, ou busque por código, título ou texto. O texto completo abre em cada cartão."}
          </p>

          <form action="/consulta-gistm" className="mt-6 flex max-w-xl flex-wrap items-center gap-2">
            {topicNum > 0 && <input type="hidden" name="t" value={topicNum} />}
            {principleNum > 0 && <input type="hidden" name="p" value={principleNum} />}
            {en && <input type="hidden" name="lang" value="en" />}
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">{en ? "Search" : "Buscar"}</span>
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-300" />
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder={en ? "Code, title or text (e.g. 10.1, tailings, closure)" : "Código, título ou texto (ex.: 10.1, fechamento, água)"}
                className="w-full rounded-full border border-brand-600 bg-white/95 py-2.5 pl-10 pr-4 text-sm text-mineral-900 placeholder:text-mineral-500 focus:outline-none focus:ring-2 focus:ring-accent-300"
              />
            </label>
            <button type="submit" className="rounded-full bg-accent-400 px-5 py-2.5 text-sm font-medium text-brand-900 hover:bg-accent-300">
              {en ? "Search" : "Buscar"}
            </button>
          </form>
        </div>
      </section>

      <PageBody className="space-y-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">
          {/* Seção transversal: cada camada é um tópico do GISTM e também um filtro. */}
          <div className="rounded-2xl border border-mineral-200/80 bg-white p-5 shadow-[var(--shadow-card)] lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-mineral-900">{en ? "Cross-section" : "Seção transversal"}</p>
              {topicNum > 0 && (
                <Link href={href({ q: q || undefined })} className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:underline">
                  <X size={12} />
                  {en ? "All layers" : "Todas as camadas"}
                </Link>
              )}
            </div>
            <svg viewBox="0 0 340 214" role="img" aria-label={en ? "Cross-section with six topic layers" : "Seção transversal com seis camadas de tópicos"} className="w-full">
              {/* Reservatório e talude, em cores da marca. */}
              <rect x="0" y="0" width="340" height="214" rx="12" fill="#f4f8fc" />
              {layers.map(({ t, y, selected, roman }) => (
                <a key={t.number} href={href({ t: t.number, q: q || undefined })}>
                  <rect
                    x="10"
                    y={y}
                    width="320"
                    height={LAYER_H}
                    rx="8"
                    fill={selected ? MARINHO : MARINHO_MEDIO}
                    fillOpacity={selected ? 1 : topicNum ? 0.35 : 0.9}
                    stroke={selected ? DAMASCO : "none"}
                    strokeWidth={selected ? 2.5 : 0}
                  />
                  <text x="22" y={y + 19} fill="#ffc4a1" fontSize="11" fontWeight="600">
                    {roman}
                  </text>
                  <text x="46" y={y + 19} fill="#ffffff" fontSize="12" fontWeight="500">
                    {(en ? t.nameEn : t.name).length > 34 ? `${(en ? t.nameEn : t.name).slice(0, 33)}…` : en ? t.nameEn : t.name}
                  </text>
                  <text x="46" y={y + 35} fill={NEVOA_ESCURA} fontSize="10">
                    {REQUIREMENTS.filter((r) => themeById.get(r.themeNumber)?.topicNumber === t.number).length}{" "}
                    {en ? "requirements" : "requisitos"}
                  </text>
                </a>
              ))}
            </svg>
            <p className="mt-3 text-xs text-mineral-500">
              {en ? "Click a layer to filter. The darker layer is the one selected." : "Clique numa camada para filtrar. A camada escura é a selecionada."}
            </p>
          </div>

          {/* Lista de resultados. */}
          <div className="space-y-5 lg:col-span-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-mineral-600">
                <strong className="text-mineral-900">{results.length}</strong> {en ? "of" : "de"} {REQUIREMENTS.length}{" "}
                {en ? "requirements" : "requisitos"}
                {activeTopic && ` · ${en ? activeTopic.nameEn : activeTopic.name}`}
              </span>
              {(topicNum || principleNum || q) && (
                <Link href="/consulta-gistm" className="ml-auto text-xs font-medium text-brand-600 hover:underline">
                  {en ? "Clear filters" : "Limpar filtros"}
                </Link>
              )}
            </div>

            {/* Princípios do tópico escolhido, como chips. */}
            <div className="flex flex-wrap gap-1.5">
              {principlesOfTopic.map((p) => {
                const active = p.number === principleNum;
                return (
                  <Link
                    key={p.number}
                    href={href({ t: topicNum || undefined, p: active ? undefined : p.number, q: q || undefined })}
                    className={clsx(
                      "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      active
                        ? "border-brand-800 bg-brand-800 text-white"
                        : "border-mineral-200 bg-white text-mineral-700 hover:border-brand-400"
                    )}
                    title={en ? p.nameEn : p.name}
                  >
                    {p.number}. {shortPrinciple(p.number, en ? p.nameEn : p.name, lang)}
                  </Link>
                );
              })}
            </div>

            {results.length === 0 ? (
              <EmptyState>{en ? "No requirement matches these filters." : "Nenhum requisito com esses filtros."}</EmptyState>
            ) : (
              groups.map(({ theme, items }) => (
                <section key={theme.number} className="space-y-2">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-mineral-900">
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                      style={{ background: activeTheme?.number === theme.number ? DAMASCO : MARINHO_MEDIO }}
                    >
                      {theme.number}
                    </span>
                    {shortPrinciple(theme.number, en ? theme.nameEn : theme.name, lang)}
                    <span className="text-xs font-normal text-mineral-500">({items.length})</span>
                  </h2>
                  <ul className="space-y-2">
                    {items.map((r) => {
                      const title = shortTitle(r.code, r.description.split(". ")[0], lang);
                      const body = en ? r.descriptionEn : r.description;
                      return (
                        <li key={r.code} className="rounded-xl border border-mineral-200/80 bg-white shadow-[var(--shadow-card)]">
                          <details className="group">
                            <summary className="flex cursor-pointer list-none items-start gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                              <span className="mt-0.5 shrink-0 rounded-md bg-brand-800 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                                {r.code}
                              </span>
                              <span className="min-w-0 flex-1 text-sm font-medium text-mineral-900">{title}</span>
                              <span className="shrink-0 text-xs font-medium text-brand-600 group-open:hidden">{en ? "Read" : "Ler"}</span>
                              <span className="hidden shrink-0 text-xs font-medium text-brand-600 group-open:inline">{en ? "Close" : "Fechar"}</span>
                            </summary>
                            <div className="border-t border-mineral-100 px-4 pb-4 pt-3">
                              <p className="text-sm leading-relaxed text-mineral-700">{body}</p>
                              <p className="mt-3 text-[11px] text-mineral-500">
                                {en ? "Source: GISTM Standard (August 2020)." : "Fonte: Padrão GISTM (agosto de 2020)."}
                              </p>
                            </div>
                          </details>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))
            )}
          </div>
        </div>

        <p className="pt-4 text-center text-sm font-medium tracking-[0.04em] text-brand-700">{BRAND_TAGLINE}</p>
      </PageBody>
    </div>
  );
}
