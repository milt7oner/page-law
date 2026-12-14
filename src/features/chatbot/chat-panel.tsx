"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { m } from "motion/react";
import { ArrowUpRight, Send, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { cn } from "@/lib/utils";
import { createGuidedProvider } from "./guided-provider";
import type { ChatInput, ChatMessage, ChatReply } from "./types";

let messageCounter = 0;
const toMessages = (reply: ChatReply, role: ChatMessage["role"] = "assistant"): ChatMessage[] =>
  reply.messages.map((message) => ({ ...message, role, id: `m${++messageCounter}` }));

/**
 * Panel del asistente. Se carga de forma diferida (next/dynamic) solo cuando la persona lo abre.
 * Para conectar IA: reemplace `createGuidedProvider()` por un proveedor que llame a /api/chat.
 */
export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const provider = useMemo(() => createGuidedProvider(), []);
  const initial = useMemo(() => provider.start(), [provider]);
  const [messages, setMessages] = useState<ChatMessage[]>(() => toMessages(initial));
  const [textMode, setTextMode] = useState<{ placeholder: string } | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    panelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function send(input: ChatInput) {
    if (busy) return;
    setBusy(true);
    const userContent = input.kind === "option" ? input.label : input.value;
    setMessages((current) => [
      // Las opciones de mensajes anteriores dejan de ser interactivas
      ...current.map((message) => ({ ...message, options: undefined })),
      { id: `m${++messageCounter}`, role: "user", content: userContent },
    ]);
    const reply = await provider.respond(input);
    setMessages((current) => [...current, ...toMessages(reply)]);
    setTextMode(reply.expectsText ? { placeholder: reply.textPlaceholder ?? "Escriba aquí" } : null);
    setBusy(false);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const value = text.trim();
    if (!value) return;
    setText("");
    void send({ kind: "text", value });
  }

  return (
    <m.div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-labelledby={titleId}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-x-3 bottom-3 z-[60] flex max-h-[min(640px,calc(100dvh-1.5rem))] flex-col overflow-hidden border border-ink/10 bg-ivory text-ink shadow-[0_30px_80px_-20px_rgb(16_16_16/0.45)] outline-none sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[400px]"
    >
      <div className="flex items-start justify-between gap-4 bg-ink px-5 py-4 text-ivory">
        <div>
          <p id={titleId} className="font-serif text-xl">
            {provider.label}
          </p>
          <p className="mt-1 text-xs text-muted-dark">Información general · No es asesoría jurídica</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar asistente"
          className="grid size-10 shrink-0 place-items-center border border-ivory/20 transition-colors hover:border-gold"
        >
          <X className="size-4" strokeWidth={1.5} />
        </button>
      </div>

      <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5" aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex flex-col gap-2", message.role === "user" && "items-end")}>
            <p
              className={cn(
                "max-w-[88%] whitespace-pre-line px-4 py-3 text-sm leading-relaxed",
                message.role === "user" ? "bg-ink text-ivory" : "border-l border-gold bg-paper",
              )}
            >
              {message.content}
            </p>
            {message.actions && (
              <div className="flex flex-wrap gap-2">
                {message.actions.map((action) =>
                  action.type === "whatsapp" ? (
                    <a
                      key={action.label}
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 bg-ink px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-ink-2"
                    >
                      <WhatsAppIcon className="size-4 text-gold" />
                      {action.label}
                    </a>
                  ) : (
                    <Link
                      key={action.label}
                      href={action.href}
                      onClick={onClose}
                      className="inline-flex min-h-10 items-center gap-2 border border-ink/20 px-4 text-xs font-semibold uppercase tracking-[0.12em] hover:border-gold-deep"
                    >
                      {action.label}
                      <ArrowUpRight className="size-3.5 text-gold-deep" />
                    </Link>
                  ),
                )}
              </div>
            )}
            {message.options && (
              <ul className="flex w-full flex-col gap-1.5">
                {message.options.map((option) => (
                  <li key={option.id}>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => send({ kind: "option", id: option.id, label: option.label })}
                      className="w-full border border-ink/12 bg-paper px-4 py-2.5 text-left text-sm transition-colors hover:border-gold-deep hover:text-gold-deep"
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {textMode && (
        <form onSubmit={onSubmit} className="flex border-t border-ink/10 bg-paper">
          <label htmlFor="chat-text" className="sr-only">
            {textMode.placeholder}
          </label>
          <input
            id="chat-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={textMode.placeholder}
            maxLength={80}
            autoComplete="given-name"
            autoFocus
            className="min-h-12 flex-1 bg-transparent px-5 text-sm outline-none placeholder:text-muted"
          />
          <button type="submit" aria-label="Enviar" className="grid w-14 place-items-center text-gold-deep hover:text-ink">
            <Send className="size-4" strokeWidth={1.5} />
          </button>
        </form>
      )}
    </m.div>
  );
}
