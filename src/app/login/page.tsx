import Link from "next/link";
import { BrandSignature, BrandTagline, NorthHemisphere, BRAND_TAGLINE } from "@/components/CompassMark";
import { loginAction } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import { isPublicSignupAllowed } from "@/lib/signup-policy";

// Os quatro valores da marca (Manual, p. 5).
const VALUES = ["Facilidade", "Segurança", "Velocidade", "Continuidade"];

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  const signupAllowed = isPublicSignupAllowed();

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[1.15fr_1fr]">
      {/* Painel da marca: marinho, grafismo do hemisfério norte e a frase da marca. */}
      <aside className="relative hidden overflow-hidden bg-brand-800 px-14 py-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 aspect-square" aria-hidden>
          <NorthHemisphere />
        </div>

        <div className="relative">
          <BrandSignature tone="dark" height={52} />
        </div>

        <div className="relative mt-auto mb-auto max-w-md">
          <p className="text-[2.5rem] font-medium leading-[1.1] tracking-[-0.01em]">{BRAND_TAGLINE}</p>
          <p className="mt-5 text-base leading-relaxed text-brand-300">
            Seu norte para uma conformidade com o GISTM mais clara, rastreável e orientada.
          </p>
        </div>

        <ul className="relative flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-300">
          {VALUES.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </aside>

      {/* Formulário */}
      <main className="flex items-center justify-center bg-mineral-50 px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Em telas pequenas o painel da marca some: a assinatura vem para cá. */}
          <div className="mb-10 flex flex-col items-center gap-3 lg:hidden">
            <BrandSignature tone="light" layout="vertical" height={132} />
            <BrandTagline />
          </div>

          <h1 className="text-mineral-900" style={{ fontSize: "1.75rem" }}>
            Entrar
          </h1>
          <p className="mt-1 text-sm text-mineral-500">Use o e-mail cadastrado na sua organização.</p>

          <form action={loginAction} className="mt-8 space-y-5">
            {erro === "bloqueado" && (
              <p className="rounded-lg border border-state-bad-line bg-state-bad-soft px-3 py-2.5 text-sm text-mineral-900">
                Muitas tentativas incorretas seguidas. A conta foi bloqueada por alguns minutos.
              </p>
            )}
            {erro === "1" && (
              <p className="rounded-lg border border-state-bad-line bg-state-bad-soft px-3 py-2.5 text-sm text-mineral-900">
                E-mail ou senha incorretos.
              </p>
            )}
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-mineral-600">E-mail</span>
              <input
                type="email"
                name="email"
                required
                autoFocus
                autoComplete="username"
                placeholder="nome@empresa.com"
                className="input py-2.5"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-mineral-600">Senha</span>
              <input type="password" name="password" required autoComplete="current-password" className="input py-2.5" />
            </label>
            <SubmitButton
              pendingLabel="Entrando..."
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-800 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-600"
            >
              Entrar
            </SubmitButton>
          </form>

          {signupAllowed && (
            <p className="mt-6 text-center text-sm text-mineral-500">
              Ainda não tem uma conta?{" "}
              <Link href="/cadastro" className="font-medium text-accent-600 hover:underline">
                Criar organização
              </Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
