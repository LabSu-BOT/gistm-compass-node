"use server";

import { assertInstallationOwnership } from "@/lib/context";
import { answerQuestionAboutInstallation, ChatNotConfiguredError, type ChatAnswer } from "@/lib/ai-chat";

export type AskResult = { ok: true; answer: ChatAnswer } | { ok: false; error: string };

// Devolve o erro como dado em vez de lançar: em produção o Next esconde a
// mensagem de exceções de Server Actions e o usuário via um texto técnico em
// inglês.
export async function askQuestion(installationId: string, question: string): Promise<AskResult> {
  await assertInstallationOwnership(installationId);

  const trimmed = question.trim();
  if (!trimmed) return { ok: false, error: "Digite uma pergunta." };
  if (trimmed.length > 1000) {
    return { ok: false, error: "Pergunta muito longa (máximo 1000 caracteres)." };
  }

  try {
    return { ok: true, answer: await answerQuestionAboutInstallation(installationId, trimmed) };
  } catch (error) {
    if (error instanceof ChatNotConfiguredError) {
      return {
        ok: false,
        error:
          "O assistente não está configurado nesta instalação da plataforma (falta a chave da IA). " +
          "Avise o administrador.",
      };
    }
    console.error("[assistente] falha ao responder:", error);
    return {
      ok: false,
      error: "O assistente está indisponível no momento. Tente de novo em alguns minutos; se continuar, avise o administrador.",
    };
  }
}
