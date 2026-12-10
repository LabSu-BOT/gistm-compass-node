// Extensões aceitas como evidência/documento de conformidade: os formatos
// que `text-extraction.ts` sabe ler (.txt/.md/.docx/.xlsx/.pdf) mais os
// formatos de escritório e imagem comuns em evidência (foto de campo,
// planilha antiga .xls, apresentação, CSV) que não têm extração de texto
// mas são conteúdo legítimo de upload.
const ALLOWED_EXTENSIONS = new Set([
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".txt",
  ".md",
  ".csv",
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  // Desenhos de CAD: entram como documento, sem leitura de texto.
  ".dxf",
  ".dwg",
]);

/**
 * Sem limite de tamanho por arquivo na plataforma. O teto de 5GB é o máximo
 * de um único upload no S3 (acima disso o S3 exige envio em partes).
 */
export const MAX_DIRECT_FILE_SIZE_BYTES = 5 * 1024 * 1024 * 1024; // 5GB (teto do S3)
/**
 * Acima disso o documento entra, mas sem leitura de texto pela IA, para não
 * estourar a memória do servidor. Não é limite de upload.
 */
export const MAX_TEXT_EXTRACTION_BYTES = 200 * 1024 * 1024; // 200MB

export function isAllowedExtension(ext: string) {
  return ALLOWED_EXTENSIONS.has(ext.toLowerCase());
}

export function assertUploadAllowed(file: File, ext: string) {
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(
      `Tipo de arquivo "${ext || "sem extensão"}" não é aceito. Formatos aceitos: ${Array.from(ALLOWED_EXTENSIONS).join(", ")}.`
    );
  }
}
