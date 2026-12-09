"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { X } from "lucide-react";
import { ChatPanel } from "@/components/ChatPanel";
import { CompassMark } from "@/components/CompassMark";

/**
 * Assistente como botão flutuante no canto inferior direito, presente em
 * todas as abas da estrutura (item 6). Abre um painel lateral sem sair da
 * tela atual. A conversa é mantida enquanto o usuário navega entre as abas,
 * porque este componente fica no layout da estrutura.
 */
export function AssistantFab({
  installationId,
  installationName,
  lang = "pt",
}: {
  installationId: string;
  installationName?: string;
  lang?: "pt" | "en";
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="print:hidden">
      {/* Painel: fica montado (só escondido) para não perder a conversa. */}
      <div
        className={clsx(
          "fixed inset-0 z-50 bg-mineral-900/25 transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        className={clsx(
          "fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col bg-mineral-50 shadow-[var(--shadow-float)] transition-transform duration-200",
          open ? "translate-x-0" : "translate-x-full"
        )}
        aria-label={lang === "en" ? "Assistant" : "Assistente"}
        aria-hidden={!open}
      >
        {/* Cabeçalho marinho com o símbolo, como o topo da plataforma. */}
        <div className="flex items-center gap-3 bg-brand-800 px-5 py-4 text-white">
          <CompassMark tone="dark" size={34} />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent-300">{lang === "en" ? "Assistant" : "Assistente"}</p>
            <p className="truncate text-sm font-medium" title={installationName}>
              {installationName ?? "GISTM Compass"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full p-1.5 text-brand-300 hover:bg-white/10 hover:text-white"
            aria-label={lang === "en" ? "Close assistant" : "Fechar assistente"}
          >
            <X size={18} />
          </button>
        </div>
        <ChatPanel installationId={installationId} className="flex min-h-0 flex-1 flex-col" lang={lang} />
      </aside>

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-brand-800 py-2 pl-2 pr-5 text-sm font-medium text-white shadow-[var(--shadow-float)] transition-colors hover:bg-brand-600"
          aria-label={lang === "en" ? "Open assistant" : "Abrir assistente"}
          title={lang === "en" ? "Ask about this structure's documents" : "Pergunte sobre a documentação desta estrutura"}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <CompassMark tone="dark" size={28} />
          </span>
          {lang === "en" ? "Assistant" : "Assistente"}
        </button>
      )}
    </div>
  );
}
