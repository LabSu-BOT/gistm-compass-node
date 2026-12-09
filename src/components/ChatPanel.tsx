"use client";

import { useRef, useState, useTransition } from "react";
import { ArrowUp, ArrowRight, FileText, AlertTriangle } from "lucide-react";
import { CompassMark } from "@/components/CompassMark";
import { askQuestion } from "@/app/instalacoes/[installationId]/assistente/actions";
import type { ChatSource } from "@/lib/ai-chat";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "error";
  content: string;
  sources?: ChatSource[];
}

const SUGGESTIONS = {
  pt: [
    "Existe plano de resposta a emergências para esta estrutura?",
    "Quem é o Engenheiro de Registro responsável?",
    "Há evidência de consulta pública com comunidades afetadas?",
  ],
  en: [
    "Is there an emergency response plan for this structure?",
    "Who is the responsible Registered Engineer?",
    "Is there evidence of public consultation with affected communities?",
  ],
};

export function ChatPanel({
  installationId,
  className,
  lang = "pt",
}: {
  installationId: string;
  lang?: "pt" | "en";
  /** Permite usar o chat dentro do painel flutuante do Assistente (item 6). */
  className?: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);

  function send(question: string) {
    const trimmed = question.trim();
    if (!trimmed || isPending) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    startTransition(async () => {
      try {
        const result = await askQuestion(installationId, trimmed, lang);
        setMessages((prev) => [
          ...prev,
          result.ok
            ? {
                id: crypto.randomUUID(),
                role: "assistant",
                content: result.answer.answer,
                sources: result.answer.sources,
              }
            : { id: crypto.randomUUID(), role: "error", content: result.error },
        ]);
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "error",
            content: lang === "en" ? "Could not reach the server. Check your connection and try again." : "Não foi possível falar com o servidor. Verifique a conexão e tente de novo.",
          },
        ]);
      } finally {
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
      }
    });
  }

  return (
    <div
      className={
        className ??
        "flex h-[calc(100vh-220px)] min-h-[420px] flex-col rounded-xl border border-mineral-200 bg-white shadow-sm"
      }
    >
      <div className="flex-1 overflow-y-auto px-5 py-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col justify-center">
            <CompassMark size={44} />
            <p className="mt-4 text-lg font-medium text-mineral-900">{lang === "en" ? "Ask about this structure" : "Pergunte sobre esta estrutura"}</p>
            <p className="mt-1 text-sm text-mineral-500">
              As respostas vêm da Documentação importada e citam o documento de origem.
            </p>
            <div className="mt-6 space-y-2">
              {SUGGESTIONS[lang].map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="group flex w-full items-center gap-3 rounded-xl border border-mineral-200 bg-white px-4 py-3 text-left text-sm text-mineral-800 transition-colors hover:border-brand-800"
                >
                  <span className="flex-1">{s}</span>
                  <ArrowRight size={15} className="shrink-0 text-mineral-400 transition-colors group-hover:text-accent-600" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} msg={msg} />
            ))}
            {isPending && (
              <div className="flex items-center gap-2.5 text-xs text-mineral-500">
                <CompassMark size={22} className="animate-pulse" />
                {lang === "en" ? "Checking the documents…" : "Consultando os documentos…"}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-t border-mineral-200 bg-white px-4 py-3"
      >
        <div className="flex items-center gap-2 rounded-full border border-mineral-300 bg-mineral-50 py-1.5 pl-4 pr-1.5 focus-within:border-brand-800">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === "en" ? "Ask about the structure, evidence or requirements" : "Pergunte sobre a estrutura, evidências ou requisitos"}
            className="min-w-0 flex-1 bg-transparent text-sm text-mineral-900 placeholder:text-mineral-400 focus:outline-none"
            disabled={isPending}
            maxLength={1000}
            aria-label={lang === "en" ? "Question" : "Pergunta"}
          />
          <button
            type="submit"
            disabled={isPending || !input.trim()}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={lang === "en" ? "Send" : "Enviar"}
            title={lang === "en" ? "Send" : "Enviar"}
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}

function ChatBubble({ msg }: { msg: ChatMessage }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-800 px-4 py-2.5 text-sm text-white">
          {msg.content}
        </div>
      </div>
    );
  }

  if (msg.role === "error") {
    return (
      <div className="flex items-start gap-2.5 rounded-xl border border-state-bad-line bg-state-bad-soft px-4 py-3 text-sm text-mineral-900">
        <AlertTriangle size={16} className="mt-0.5 shrink-0 text-state-bad" />
        <span>{msg.content}</span>
      </div>
    );
  }

  return (
    <div className="flex gap-2.5">
      <CompassMark size={26} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="space-y-1.5 rounded-2xl rounded-tl-md border border-mineral-200 bg-white px-4 py-3 text-sm leading-relaxed text-mineral-800">
          <LiteMarkdown text={msg.content} />
        </div>
        {msg.sources && msg.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {msg.sources.map((s) => (
              <span
                key={s.documentId}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-mineral-200 bg-white px-2.5 py-1 text-[11px] text-mineral-600"
                title={`${s.title} (${s.type})`}
              >
                <FileText size={11} className="shrink-0 text-accent-600" />
                <span className="truncate">{s.title}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Formatação mínima da resposta da IA: **negrito**, listas com "- " e
 * parágrafos. Remove ids internos de documento que às vezes vêm no texto.
 */
function LiteMarkdown({ text }: { text: string }) {
  const clean = text.replace(/\s*\((?:id|documentId)\s*[=:]\s*[a-z0-9]+\)/gi, "").replace(/^#{1,6}\s+/gm, "");
  const inline = (line: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part.replace(/\*/g, "")
    );
  return (
    <>
      {clean.split(/\n+/).map((line, i) => {
        const bullet = line.match(/^\s*[-•]\s+(.*)$/);
        return bullet ? (
          <p key={i} className="flex gap-1.5 pl-1">
            <span aria-hidden>•</span>
            <span>{inline(bullet[1])}</span>
          </p>
        ) : (
          <p key={i}>{inline(line)}</p>
        );
      })}
    </>
  );
}
