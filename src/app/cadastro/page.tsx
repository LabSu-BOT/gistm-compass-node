import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell, AuthField, AUTH_INPUT, AUTH_BUTTON } from "@/components/AuthShell";
import { signupAction } from "./actions";
import { SubmitButton } from "@/components/SubmitButton";
import { isPublicSignupAllowed } from "@/lib/signup-policy";

export default function CadastroPage() {
  if (!isPublicSignupAllowed()) {
    redirect("/login");
  }

  return (
    <AuthShell
      title="Criar organização"
      subtitle="A conta da sua empresa e o primeiro usuário administrador."
      footer={
        <>
          Já tem uma conta?{" "}
          <Link href="/login" className="font-medium text-accent-600 hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <form action={signupAction} className="space-y-5">
        <AuthField label="Nome da organização">
          <input name="orgName" required autoFocus className={AUTH_INPUT} placeholder="Ex.: Mineradora Exemplo S.A." />
        </AuthField>
        <AuthField label="Seu nome">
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
        <AuthField label="Senha" hint="Mínimo de 8 caracteres.">
          <input type="password" name="password" required minLength={8} autoComplete="new-password" className={AUTH_INPUT} />
        </AuthField>
        <SubmitButton pendingLabel="Criando..." className={AUTH_BUTTON}>
          Criar organização
        </SubmitButton>
      </form>
    </AuthShell>
  );
}
