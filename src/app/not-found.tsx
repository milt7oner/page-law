import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end bg-ink pb-24 pt-40 text-ivory">
      <div className="container-site">
        <p className="type-eyebrow flex items-center gap-4 text-gold">
          <span aria-hidden className="h-px w-8 bg-gold" />
          Error 404
        </p>
        <h1 className="type-h1 mt-6 max-w-3xl">Esta página no existe, pero su caso sí importa.</h1>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <ButtonLink href="/" tone="dark">
            Volver al inicio
          </ButtonLink>
          <ButtonLink href="/contacto" tone="dark" variant="outline" icon={false}>
            Contáctenos
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
