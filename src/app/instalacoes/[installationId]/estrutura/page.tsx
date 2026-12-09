import { getInstallationContext } from "@/lib/context";
import { PageHeader, PageBody, Card } from "@/components/ui";
import { InstallationFormFields } from "@/components/InstallationFormFields";
import { SubmitButton } from "@/components/SubmitButton";
import { updateInstallation } from "@/app/instalacoes/actions";
import { resolveLang } from "@/lib/lang";

export const dynamic = "force-dynamic";

export default async function EstruturaPage({
  params,
  searchParams,
}: {
  params: Promise<{ installationId: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { installationId } = await params;
  const lang = await resolveLang((await searchParams).lang);
  const { installation } = await getInstallationContext(installationId);

  return (
    <div>
      <PageHeader title={lang === "en" ? "Structure data" : "Dados da estrutura"} />
      <PageBody>
        <Card className="max-w-4xl px-6 py-6">
          <form action={updateInstallation.bind(null, installation.id)} className="space-y-6">
            <InstallationFormFields installation={installation} lang={lang} />
            <div className="border-t border-mineral-100 pt-4">
              <SubmitButton pendingLabel={lang === "en" ? "Saving…" : "Salvando…"} className="btn-primary">
                {lang === "en" ? "Save data" : "Salvar dados"}
              </SubmitButton>
            </div>
          </form>
        </Card>
      </PageBody>
    </div>
  );
}
