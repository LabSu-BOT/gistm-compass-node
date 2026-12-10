import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell, AuthField, AUTH_INPUT, AUTH_BUTTON } from "@/components/AuthShell";
import { signupAction } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import { isPublicSignupAllowed } from "@/lib/signup-policy";
import { resolveLang } from "@/lib/lang";

export default async function CadastroPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  if (!isPublicSignupAllowed()) {
    redirect("/login");
  }
  const lang = await resolveLang((await searchParams).lang);

  return (
    <AuthShell
      lang={lang}
      title={lang === "en" ? "Create organization" : "Criar organização"}
      subtitle={lang === "en" ? "Your company account and the first administrator user." : "A conta da sua empresa e o primeiro usuário administrador."}
      footer={
        <>
          {lang === "en" ? "Already have an account?" : "Já tem uma conta?"}{" "}
          <Link href="/login" className="font-medium text-accent-600 hover:underline">
            {lang === "en" ? "Sign in" : "Entrar"}
          </Link>
        </>
      }
    >
      <form action={signupAction} className="space-y-5">
        <AuthField label={lang === "en" ? "Organization name" : "Nome da organização"}>
          <input name="orgName" required autoFocus className={AUTH_INPUT} placeholder={lang === "en" ? "E.g.: Example Mining Ltd." : "Ex.: Mineradora Exemplo S.A."} />
        </AuthField>
        <AuthField label={lang === "en" ? "Your name" : "Seu nome"}>
          <input name="name" required autoComplete="name" className={AUTH_INPUT} />
        </AuthField>
        <AuthField label="E-mail">
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="nome@empresa.com"
            className={AUTH_INPUT}
          />
        </AuthField>
        <AuthField label={lang === "en" ? "Password" : "Senha"} hint={lang === "en" ? "At least 8 characters." : "Mínimo de 8 caracteres."}>
          <input type="password" name="password" required minLength={8} autoComplete="new-password" className={AUTH_INPUT} />
        </AuthField>
        <SubmitButton pendingLabel={lang === "en" ? "Creating..." : "Criando..."} className={AUTH_BUTTON}>
          {lang === "en" ? "Create organization" : "Criar organização"}
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
