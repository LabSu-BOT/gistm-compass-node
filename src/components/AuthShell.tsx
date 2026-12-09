import type { ReactNode } from "react";
import { BrandSignature, BrandTagline, NorthHemisphere, BRAND_TAGLINE } from "@/components/CompassMark";
import { LangSwitcher } from "@/components/LangSwitcher";

// Os quatro valores da marca (Manual, p. 5).
const VALUES = {
  pt: ["Facilidade", "Segurança", "Velocidade", "Continuidade"],
  en: ["Ease", "Security", "Speed", "Continuity"],
};
const TAGLINE_TEXT = {
  pt: "Seu norte para uma conformidade com o GISTM mais clara, rastreável e orientada.",
  en: "Your north for GISTM conformance that is clearer, traceable and guided.",
};

/**
 * Moldura das telas de entrada (login e cadastro): painel da marca em marinho
 * à esquerda, no estilo das capas do manual (p. 28), e o formulário à direita.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  lang = "pt",
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  lang?: "pt" | "en";
}) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[1.15fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-brand-800 px-14 py-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 aspect-square" aria-hidden>
          <NorthHemisphere />
        </div>

        <div className="relative">
          <BrandSignature tone="dark" height={52} />
        </div>

        <div className="relative my-auto max-w-md">
          <p className="text-[2.5rem] font-medium leading-[1.1] tracking-[-0.01em]">{BRAND_TAGLINE}</p>
          <p className="mt-5 text-base leading-relaxed text-brand-300">
            {TAGLINE_TEXT[lang]}
          </p>
        </div>

        <ul className="relative flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-300">
          {VALUES[lang].map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </aside>

      <main className="relative flex items-center justify-center bg-mineral-50 px-6 py-12">
        <div className="absolute right-6 top-5">
          <LangSwitcher lang={lang} />
        </div>
        <div className="w-full max-w-sm">
          {/* Em telas pequenas o painel da marca some: a assinatura vem para cá. */}
          <div className="mb-10 flex flex-col items-center gap-3 lg:hidden">
            <BrandSignature tone="light" layout="vertical" height={132} />
            <BrandTagline />
          </div>

          <h1 className="text-mineral-900" style={{ fontSize: "1.75rem" }}>
            {title}
          </h1>
          <p className="mt-1 text-sm text-mineral-500">{subtitle}</p>

          <div className="mt-8">{children}</div>

          {footer && <div className="mt-6 text-center text-sm text-mineral-500">{footer}</div>}
        </div>
      </main>
    </div>
  );
}

/** Campo de formulário das telas de entrada. */
export function AuthField({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-mineral-600">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-mineral-500">{hint}</span>}
    </label>
  );
}

export const AUTH_INPUT = "input py-2.5";
export const AUTH_BUTTON =
  "flex w-full items-center justify-center gap-2 rounded-lg bg-brand-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-600";
export const AUTH_ERROR = "rounded-lg border border-state-bad-line bg-state-bad-soft px-3 py-2.5 text-sm text-mineral-900";
