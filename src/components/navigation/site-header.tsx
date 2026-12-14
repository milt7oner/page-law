"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { mainNavigation, primaryCta, type NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn, formatIndex } from "@/lib/utils";

const sectionIds = mainNavigation.flatMap((item) => (item.sectionId ? [item.sectionId] : []));

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(sectionIds, pathname === "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menú móvil: bloquea el scroll del fondo y permite cerrar con Escape
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const isActive = (item: NavItem) => {
    if (item.sectionId) return pathname === "/" && activeSection === item.sectionId;
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ivory transition-[background-color,border-color,backdrop-filter] duration-500",
        // Con el menú abierto se evita backdrop-filter: crearía un bloque contenedor y el overlay fijo quedaría sin altura
        open
          ? "border-b border-ivory/10 bg-ink"
          : scrolled
            ? "border-b border-ivory/10 bg-ink/92 backdrop-blur-md"
            : "border-b border-transparent",
      )}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <div className="container-site flex h-18 items-center justify-between gap-6 lg:h-22">
        <Logo onClick={() => setOpen(false)} />

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {mainNavigation.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-2 text-[0.78rem] font-medium tracking-[0.08em] transition-colors duration-300 hover:text-gold-soft",
                      active ? "text-ivory" : "text-ivory/70",
                    )}
                  >
                    {item.label}
                    {active && (
                      <m.span
                        layoutId="nav-indicator"
                        className="absolute -bottom-0.5 left-0 h-px w-full bg-gold"
                        transition={{ duration: 0.5 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink href={primaryCta.href} tone="dark" variant="outline" className="min-h-11 px-5">
              {primaryCta.label}
            </ButtonLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="grid size-11 place-items-center border border-ivory/20 transition-colors hover:border-gold xl:hidden"
          >
            {open ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu-movil"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6 }}
            className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-ink xl:hidden"
          >
            <nav aria-label="Menú móvil" className="container-site flex min-h-full flex-col justify-between py-10">
              <ul className="flex flex-col">
                {mainNavigation.map((item, index) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.6 }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item) ? "page" : undefined}
                      className="flex items-baseline gap-5 py-4 font-serif text-[2rem] leading-tight transition-colors hover:text-gold-soft"
                    >
                      <span className="type-index text-sm text-gold">{formatIndex(index)}</span>
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-6">
                <ButtonLink href={primaryCta.href} tone="dark" onClick={() => setOpen(false)} className="w-full">
                  {primaryCta.label}
                </ButtonLink>
                <p className="text-sm text-muted-dark">
                  {siteConfig.contact.address.street} · {siteConfig.contact.address.city}
                  <br />
                  <a href={`tel:${siteConfig.contact.phones[0].tel}`} className="text-ivory">
                    {siteConfig.contact.phones[0].display}
                  </a>
                </p>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
