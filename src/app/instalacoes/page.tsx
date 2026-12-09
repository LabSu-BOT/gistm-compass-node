import Link from "next/link";
import { redirect } from "next/navigation";
import { computeInstallationStats } from "@/lib/installation-stats";
import { createInstallation, deleteInstallation } from "./actions";
import { Card, EmptyState } from "@/components/ui";
import { ReadinessGauge } from "@/components/ReadinessGauge";
import { BrandSignature, BrandTagline } from "@/components/CompassMark";
import { InstallationFormFields } from "@/components/InstallationFormFields";
import { SubmitButton } from "@/components/SubmitButton";
import { Plus, Trash2, BarChart3, LogOut, Users, Search } from "lucide-react";
import { auth } from "@/auth";
import { logoutAction } from "@/lib/auth-actions";
import { withOrgContext } from "@/lib/tenant-db";
import { PHASE_LABELS } from "@/lib/applicability";
import { resolveLang } from "@/lib/lang";

const PHASE_LABELS_EN: Record<string, string> = {
  NOVA: "New (in design)",
  EM_CONSTRUCAO: "Under construction",
  OPERACAO: "In operation",
  INATIVA: "Inactive",
  FECHAMENTO: "Closing / closed",
};

export const dynamic = "force-dynamic";

export default async function InstalacoesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; nova?: string; lang?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const { q = "", nova, lang: langParam } = await searchParams;
  const lang = await resolveLang(langParam);
  const phaseLabel = (phase: string) =>
    lang === "en" ? PHASE_LABELS_EN[phase] ?? phase : PHASE_LABELS[phase as keyof typeof PHASE_LABELS];

  const installations = await withOrgContext(session.user.organizationId, async (tx) =>
    tx.installation.findMany({
      where: {
        organizationId: session.user.organizationId,
        ...(q ? { name: { contains: q } } : {}),
      },
      orderBy: { name: "asc" },
    })
  );

  const rows = await Promise.all(
    installations.map(async (installation) => ({
      installation,
      stats: await computeInstallationStats(installation.id),
    }))
  );

  const abrirCadastro = nova === "1" || (rows.length === 0 && !q);

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="bg-brand-800 text-mineral-100 print:hidden">
        <div className="content-shell flex h-14 items-center gap-4">
          <div className="flex items-center gap-2">
            <BrandSignature tone="dark" height={48} />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Link href={`/consulta-gistm${lang === "en" ? "?lang=en" : ""}`} className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-mineral-300 hover:bg-brand-700 hover:text-white">
              {lang === "en" ? "GISTM reference" : "Consulta GISTM"}
            </Link>
            {rows.length >= 2 && (
              <Link href="/instalacoes/comparar" className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-mineral-300 hover:bg-brand-700 hover:text-white">
                <BarChart3 size={14} />
                {lang === "en" ? "Compare" : "Comparar"}
              </Link>
            )}
            {session.user.role === "ADMIN" && (
              <Link href="/organizacao/usuarios" className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-mineral-300 hover:bg-brand-700 hover:text-white">
                <Users size={14} />
                {lang === "en" ? "Users" : "Usuários"}
              </Link>
            )}
            <Link href="/conta" className="max-w-[10rem] truncate rounded-md px-2.5 py-1.5 text-xs text-mineral-300 hover:bg-brand-700 hover:text-white">
              {session.user.name}
            </Link>
            <form action={logoutAction}>
              <button type="submit" className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs text-mineral-400 hover:bg-brand-700 hover:text-white" title={lang === "en" ? "Sign out" : "Sair"}>
                <LogOut size={13} />
                {lang === "en" ? "Sign out" : "Sair"}
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="content-shell py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-mineral-900" style={{ fontSize: "1.75rem" }}>
              {lang === "en" ? "Your structures" : "Suas estruturas"}
            </h1>
            <p className="mt-1 text-sm text-mineral-500">{installations.length} estrutura(s)</p>
          </div>
          <div className="flex items-center gap-2">
            <form method="get" className="relative">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mineral-400" />
              <input type="text" name="q" defaultValue={q} placeholder={lang === "en" ? "Search" : "Buscar"} className="input w-48 rounded-full pl-9" />
            </form>
            <Link href="/instalacoes?nova=1" scroll={false} className="flex items-center gap-2 rounded-full bg-brand-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-600">
              <Plus size={16} />
              {lang === "en" ? "Register structure" : "Cadastrar estrutura"}
            </Link>
          </div>
        </div>

        {abrirCadastro && (
          <Card className="mb-8 px-6 py-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-mineral-900" style={{ fontSize: "var(--text-title)" }}>
                {lang === "en" ? "New structure" : "Nova estrutura"}
              </h2>
              {rows.length > 0 && (
                <Link href="/instalacoes" className="text-xs font-medium text-mineral-500 hover:text-mineral-800">
                  {lang === "en" ? "Cancel" : "Cancelar"}
                </Link>
              )}
            </div>
            <form action={createInstallation} className="space-y-6">
              <InstallationFormFields lang={lang} />
              <div className="border-t border-mineral-100 pt-4">
                <SubmitButton pendingLabel="Cadastrando…" className="btn-primary">
                  <Plus size={15} />
                  {lang === "en" ? "Register structure" : "Cadastrar estrutura"}
                </SubmitButton>
              </div>
            </form>
          </Card>
        )}

        {rows.length === 0 ? (
          q ? (
            <Card>
              <EmptyState>{lang === "en" ? "No structure matches this search." : "Nenhuma estrutura encontrada para essa busca."}</EmptyState>
            </Card>
          ) : null
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {rows.map(({ installation, stats }) => {
              const href = `/instalacoes/${installation.id}/dashboard`;
              const validatedPct = stats.totalRequirements ? (stats.validatedCount / stats.totalRequirements) * 100 : 0;
              return (
                <Card
                  key={installation.id}
                  className="group relative flex flex-col px-5 py-5 transition-colors hover:border-brand-300"
                >
                  {/* O cartão inteiro abre a estrutura. */}
                  <Link href={href} className="absolute inset-0 rounded-2xl" aria-label={lang === "en" ? `Open ${installation.name}` : `Abrir ${installation.name}`} />

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-base font-medium text-mineral-900" title={installation.name}>
                        {installation.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-mineral-500">
                        {phaseLabel(installation.phase)}
                        {installation.location && ` · ${installation.location}`}
                        {stats.cycleName && ` · ${stats.cycleName}`}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-start gap-1">
                      {session.user.role === "ADMIN" && (
                        // Remover apaga tudo da estrutura: pede confirmação antes.
                        <details className="relative z-10 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100 [&[open]]:opacity-100">
                          <summary
                            className="cursor-pointer list-none rounded-full p-1.5 text-mineral-400 hover:bg-state-bad-soft hover:text-state-bad [&::-webkit-details-marker]:hidden"
                            title={lang === "en" ? "Remove structure" : "Remover estrutura"}
                          >
                            <Trash2 size={14} />
                          </summary>
                          <form
                            action={deleteInstallation.bind(null, installation.id)}
                            className="absolute right-0 top-full mt-2 w-72 space-y-3 rounded-xl border border-mineral-200 bg-white p-4 text-left shadow-[var(--shadow-float)]"
                          >
                            <p className="text-sm font-medium text-mineral-900">{lang === "en" ? `Remove ${installation.name}?` : `Remover ${installation.name}?`}</p>
                            <p className="text-xs text-mineral-600">
                              {lang === "en"
                                ? "Deletes documents, assessments, action plans and cycles of this structure. This cannot be undone."
                                : "Apaga documentos, avaliações, planos de ação e ciclos desta estrutura. Não dá para desfazer."}
                            </p>
                            <button type="submit" className="btn w-full bg-state-bad text-white hover:brightness-95">
                              {lang === "en" ? "Remove structure" : "Remover estrutura"}
                            </button>
                          </form>
                        </details>
                      )}
                      <ReadinessGauge score={stats.readinessScore} size={48} showLabel={false} />
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-3 divide-x divide-mineral-100">
                    <Metric label={lang === "en" ? "Compliance" : "Atendimento"} value={stats.compliancePct !== null ? `${stats.compliancePct}%` : "—"} />
                    <Metric label={lang === "en" ? "High gaps" : "Gaps altos"} value={String(stats.criticalGaps)} />
                    <Metric label={lang === "en" ? "Overdue actions" : "Ações vencidas"} value={String(stats.overdueActions)} alert={stats.overdueActions > 0} />
                  </dl>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs text-mineral-500">
                      <span>{lang === "en" ? "Validation" : "Validação"}</span>
                      <span className="tabular-nums">
                        {stats.validatedCount}/{stats.totalRequirements}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-mineral-100">
                      <div className="h-full rounded-full bg-brand-800" style={{ width: `${validatedPct}%` }} />
                    </div>
                  </div>

                </Card>
              );
            })}
          </div>
        )}
        <BrandTagline className="mt-12 text-center" />
      </div>
    </div>
  );
}

function Metric({ label, value, alert }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className="flex flex-col-reverse px-3 first:pl-0">
      <dt className="mt-0.5 text-[11px] text-mineral-500">{label}</dt>
      <dd className={`text-xl font-medium tabular-nums ${alert ? "text-state-bad" : "text-mineral-900"}`}>{value}</dd>
    </div>
  );
}
