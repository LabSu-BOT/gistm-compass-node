import Link from "next/link";
import { BrandSignature, BrandTagline } from "@/components/CompassMark";
import { loginAction } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import { isPublicSignupAllowed } from "@/lib/signup-policy";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  const signupAllowed = isPublicSignupAllowed();

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-brand-800 px-6 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3 text-white">
          <BrandSignature tone="dark" layout="vertical" height={140} />
          <BrandTagline tone="dark" />
          <h1 className="sr-only">GISTM Compass</h1>
          <p className="text-sm text-brand-300">Entre com sua conta para continuar</p>
        </div>

        <form action={loginAction} className="space-y-4 rounded-xl bg-white p-6 shadow-lg">
          {erro === "bloqueado" && (
            <p className="rounded-lg bg-state-bad-soft px-3 py-2 text-sm text-state-bad">
              Muitas tentativas incorretas seguidas. Esta conta foi bloqueada
              temporariamente — tente novamente em alguns minutos.
            </p>
          )}
          {erro === "1" && (
            <p className="rounded-lg bg-state-bad-soft px-3 py-2 text-sm text-state-bad">
              Email ou senha incorretos.
            </p>
          )}
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-mineral-600">Email</span>
            <input type="email" name="email" required autoFocus className="input" />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-mineral-600">Senha</span>
            <input type="password" name="password" required className="input" />
          </label>
          <SubmitButton
            pendingLabel="Entrando..."
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
          >
            Entrar
          </SubmitButton>
        </form>

        {signupAllowed && (
          <p className="mt-4 text-center text-sm text-brand-300">
            Ainda não tem uma conta?{" "}
            <Link href="/cadastro" className="font-medium text-accent-300 hover:underline">
              Criar organização
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
