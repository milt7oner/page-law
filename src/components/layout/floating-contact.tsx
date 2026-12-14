"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

// El panel del asistente solo se descarga cuando se abre por primera vez
const ChatPanel = dynamic(() => import("@/features/chatbot/chat-panel"), { ssr: false });

const floatingButton =
  "grid size-12 place-items-center rounded-full border border-gold/40 bg-ink text-ivory shadow-[0_12px_30px_-10px_rgb(16_16_16/0.6)] transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-gold";

/**
 * Accesos permanentes y discretos: asistente de orientación y WhatsApp Business.
 * Ubicados en la esquina inferior derecha respetando el área segura de móviles.
 * En la portada aparecen tras el primer pantallazo para no competir con los CTA del Hero.
 */
export function FloatingContact() {
  const [chatOpen, setChatOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const pathname = usePathname();
  const visible = pathname !== "/" || pastHero;
  const close = useCallback(() => setChatOpen(false), []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        className={cn(
          "fixed right-4 z-40 flex flex-col gap-3 transition-[opacity,transform] duration-500 sm:right-6",
          visible || chatOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
        // Oculto también para lectores de pantalla mientras no es visible
        inert={!visible && !chatOpen}
        style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      >
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          aria-label="Abrir asistente de orientación"
          aria-expanded={chatOpen}
          className={floatingButton}
        >
          <MessageCircle className="size-5" strokeWidth={1.5} />
        </button>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp (abre en una nueva pestaña)"
          className={floatingButton}
        >
          <WhatsAppIcon className="size-5" />
        </a>
      </div>
      <AnimatePresence>{chatOpen && <ChatPanel onClose={close} />}</AnimatePresence>
    </>
  );
}
