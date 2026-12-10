import Link from "next/link";
import { AuthShell, AuthField, AUTH_INPUT, AUTH_BUTTON, AUTH_ERROR } from "@/components/AuthShell";
import { loginAction } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import { isPublicSignupAllowed } from "@/lib/signup-policy";
import { resolveLang } from "@/lib/lang";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string; lang?: string }>;
}) {
  const { erro, lang: langParam } = await searchParams;
  const lang = await resolveLang(langParam);
  const signupAllowed = isPublicSignupAllowed();

  return (
    <AuthShell
      lang={lang}
      title={lang === "en" ? "Sign in" : "Entrar"}
      subtitle={lang === "en" ? "Use the e-mail registered in your organization." : "Use o e-mail cadastrado na sua organização."}
      footer={
        signupAllowed && (
          <>
            {lang === "en" ? "Don't have an account yet?" : "Ainda não tem uma conta?"}{" "}
            <Link href="/cadastro" className="font-medium text-accent-600 hover:underline">
              {lang === "en" ? "Create organization" : "Criar organização"}
            </Link>
          </>
        )
      }
    >
      <form action={loginAction} className="space-y-5">
        {erro === "bloqueado" && (
          <p className={AUTH_ERROR}>
            {lang === "en"
              ? "Too many incorrect attempts in a row. The account was locked for a few minutes."
              : "Muitas tentativas incorretas seguidas. A conta foi bloqueada por alguns minutos."}
          </p>
        )}
        {erro === "1" && <p className={AUTH_ERROR}>{lang === "en" ? "Incorrect e-mail or password." : "E-mail ou senha incorretos."}</p>}
        <AuthField label={lang === "en" ? "E-mail" : "E-mail"}>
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
        <AuthField label={lang === "en" ? "Password" : "Senha"}>
          <input type="password" name="password" required autoComplete="current-password" className={AUTH_INPUT} />
        </AuthField>
        <SubmitButton pendingLabel={lang === "en" ? "Signing in..." : "Entrando..."} className={AUTH_BUTTON}>
          {lang === "en" ? "Sign in" : "Entrar"}
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
