-- Modelos de justificativa passam a pertencer a uma organização. Antes eram
-- visíveis para todas as empresas da plataforma.
ALTER TABLE "JustificationTemplate" ADD COLUMN "organizationId" TEXT;

-- Modelos antigos: se só existe uma organização, ficam com ela. Com mais de
-- uma não dá para saber de quem eram, então ficam sem dono e deixam de
-- aparecer.
UPDATE "JustificationTemplate"
SET "organizationId" = (SELECT id FROM "Organization" LIMIT 1)
WHERE "organizationId" IS NULL
  AND (SELECT count(*) FROM "Organization") = 1;

CREATE INDEX "JustificationTemplate_organizationId_idx" ON "JustificationTemplate"("organizationId");

ALTER TABLE "JustificationTemplate" ADD CONSTRAINT "JustificationTemplate_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "JustificationTemplate" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "JustificationTemplate" FORCE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS justification_template_tenant ON "JustificationTemplate";
CREATE POLICY justification_template_tenant ON "JustificationTemplate"
  FOR ALL
  USING (app_rls_open() OR "organizationId" = app_current_org_id())
  WITH CHECK (app_rls_open() OR "organizationId" = app_current_org_id());
