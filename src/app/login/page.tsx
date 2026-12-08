import Link from "next/link";
import { AuthShell, AuthField, AUTH_INPUT, AUTH_BUTTON, AUTH_ERROR } from "@/components/AuthShell";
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
    <AuthShell
      title="Entrar"
      subtitle="Use o e-mail cadastrado na sua organização."
      footer={
        signupAllowed && (
          <>
            Ainda não tem uma conta?{" "}
            <Link href="/cadastro" className="font-medium text-accent-600 hover:underline">
              Criar organização
            </Link>
          </>
        )
      }
    >
      <form action={loginAction} className="space-y-5">
        {erro === "bloqueado" && (
          <p className={AUTH_ERROR}>Muitas tentativas incorretas seguidas. A conta foi bloqueada por alguns minutos.</p>
        )}
        {erro === "1" && <p className={AUTH_ERROR}>E-mail ou senha incorretos.</p>}
        <AuthField label="E-mail">
          <input
            type="email"
            name="email"
            required
            autoFocus
            autoComplete="username"
            placeholder="nome@empresa.com"
            className={AUTH_INPUT}
          />
        </AuthField>
        <AuthField label="Senha">
          <input type="password" name="password" required autoComplete="current-password" className={AUTH_INPUT} />
        </AuthField>
        <SubmitButton pendingLabel="Entrando..." className={AUTH_BUTTON}>
          Entrar
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
