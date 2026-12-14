"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, m } from "motion/react";
import { Check, CircleAlert, LoaderCircle } from "lucide-react";
import { practiceAreas } from "@/data/practice-areas";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { submitContactRequest } from "./actions";
import {
  UNSURE_AREA,
  contactSchema,
  preferredContactOptions,
  type ContactFormValues,
  type ContactSubmissionResult,
} from "./schema";

const fieldBase =
  "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-gold-deep";

const serverMessages: Record<Exclude<ContactSubmissionResult["status"], "success" | "invalid">, string> = {
  "rate-limited": "Hemos recibido varias solicitudes desde su conexión. Espere unos minutos o escríbanos por WhatsApp.",
  unavailable: "El formulario aún no está conectado. Mientras tanto, contáctenos por WhatsApp o por teléfono.",
  error: "No pudimos enviar su solicitud en este momento. Inténtelo de nuevo o escríbanos por WhatsApp.",
};

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: FieldError;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="type-eyebrow text-[0.66rem] text-muted">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 flex items-start gap-1.5 text-xs text-[#9b2c2c]">
          <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />
          {error.message}
        </p>
      )}
    </div>
  );
}

/** Atributos ARIA consistentes para cada campo. */
const describedBy = (id: string, error?: FieldError, hint?: boolean) =>
  ({
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  }) as const;

const borderFor = (error?: FieldError) => (error ? "border-[#9b2c2c]" : "border-ink/20");

export function ContactForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      area: "",
      description: "",
      privacyConsent: false,
      website: "",
      startedAt: 0,
    },
  });

  // Marca de tiempo para detectar envíos automatizados demasiado rápidos
  useEffect(() => setValue("startedAt", Date.now()), [setValue, sent]);

  const descriptionLength = useWatch({ control, name: "description" })?.length ?? 0;

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    const result = await submitContactRequest(values).catch((): ContactSubmissionResult => ({ status: "error" }));

    if (result.status === "success") {
      setSent(true);
      reset();
      return;
    }
    if (result.status === "invalid") {
      for (const [field, message] of Object.entries(result.fieldErrors)) {
        setError(field as keyof ContactFormValues, { message });
      }
      return;
    }
    setServerError(serverMessages[result.status]);
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {sent ? (
        <m.div
          key="sent"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          role="status"
          className="flex flex-col items-start gap-6 py-6"
        >
          <span className="grid size-14 place-items-center rounded-full border border-gold-deep/50 text-gold-deep">
            <Check aria-hidden className="size-6" strokeWidth={1.25} />
          </span>
          <h3 className="type-h3">Recibimos su caso.</h3>
          <p className="max-w-md text-muted">
            Gracias por confiar en nosotros. Un integrante del equipo revisará su solicitud y se comunicará con usted por
            el medio que eligió. Si su asunto es urgente, puede escribirnos también por WhatsApp.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
              <WhatsAppIcon className="size-4 text-gold" /> Escribir por WhatsApp
            </a>
            <button type="button" onClick={() => setSent(false)} className={buttonClasses({ variant: "outline" })}>
              Enviar otra consulta
            </button>
          </div>
        </m.div>
      ) : (
        <m.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Formulario Cuéntenos su caso"
          className="grid gap-x-8 gap-y-9 sm:grid-cols-2"
        >
          <Field id="fullName" label="Nombre completo" error={errors.fullName}>
            <input
              id="fullName"
              autoComplete="name"
              className={cn(fieldBase, borderFor(errors.fullName))}
              {...describedBy("fullName", errors.fullName)}
              {...register("fullName")}
            />
          </Field>

          <Field id="email" label="Correo electrónico" error={errors.email}>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className={cn(fieldBase, borderFor(errors.email))}
              {...describedBy("email", errors.email)}
              {...register("email")}
            />
          </Field>

          <Field id="phone" label="Teléfono / WhatsApp" error={errors.phone}>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={cn(fieldBase, borderFor(errors.phone))}
              {...describedBy("phone", errors.phone)}
              {...register("phone")}
            />
          </Field>

          <Field id="city" label="Ciudad o país de residencia" error={errors.city}>
            <input
              id="city"
              autoComplete="address-level2"
              className={cn(fieldBase, borderFor(errors.city))}
              {...describedBy("city", errors.city)}
              {...register("city")}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field id="area" label="¿Con qué área se relaciona su consulta?" error={errors.area}>
              <select
                id="area"
                className={cn(fieldBase, borderFor(errors.area), "cursor-pointer appearance-none bg-[length:12px] bg-[right_4px_center] bg-no-repeat")}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none' stroke='%237d6431' stroke-width='1.2'%3E%3Cpath d='m1 1.5 5 5 5-5'/%3E%3C/svg%3E\")",
                }}
                {...describedBy("area", errors.area)}
                {...register("area")}
              >
                <option value="" disabled>
                  Seleccione una opción
                </option>
                {practiceAreas.map((area) => (
                  <option key={area.slug} value={area.slug}>
                    {area.name}
                  </option>
                ))}
                <option value={UNSURE_AREA}>No estoy seguro</option>
              </select>
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field
              id="description"
              label="Cuéntenos brevemente su caso"
              error={errors.description}
              hint="Una descripción general es suficiente. Por seguridad, no incluya números de documentos, historias clínicas ni datos bancarios."
            >
              <textarea
                id="description"
                rows={5}
                maxLength={1500}
                className={cn(fieldBase, borderFor(errors.description), "resize-y")}
                {...describedBy("description", errors.description, true)}
                {...register("description")}
              />
            </Field>
            <p className="mt-1 text-right text-[0.7rem] text-muted" aria-hidden>
              {descriptionLength} / 1500
            </p>
          </div>

          <fieldset className="sm:col-span-2">
            <legend className="type-eyebrow text-[0.66rem] text-muted">¿Cómo prefiere que le contactemos?</legend>
            <div className="mt-4 grid grid-cols-3 border border-ink/15">
              {preferredContactOptions.map((option, index) => (
                <label
                  key={option.value}
                  className={cn(
                    "relative flex min-h-12 cursor-pointer items-center justify-center text-sm transition-colors has-[:checked]:bg-ink has-[:checked]:text-ivory has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-gold",
                    index > 0 && "border-l border-ink/15",
                  )}
                >
                  <input
                    type="radio"
                    value={option.value}
                    className="sr-only"
                    aria-describedby={errors.preferredContact ? "preferredContact-error" : undefined}
                    {...register("preferredContact")}
                  />
                  {option.label}
                </label>
              ))}
            </div>
            {errors.preferredContact && (
              <p id="preferredContact-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-[#9b2c2c]">
                <CircleAlert aria-hidden className="size-3.5" />
                {errors.preferredContact.message}
              </p>
            )}
          </fieldset>

          {/* Campo trampa: invisible para personas, atractivo para bots */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Sitio web</label>
            <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
          </div>

          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-muted">
              <input
                type="checkbox"
                className="mt-1 size-5 shrink-0 cursor-pointer accent-ink"
                aria-invalid={errors.privacyConsent ? true : undefined}
                aria-describedby={errors.privacyConsent ? "privacyConsent-error" : undefined}
                {...register("privacyConsent")}
              />
              <span>
                Autorizo a {"Cuénteme su Caso S.A.S."} a tratar mis datos personales para atender esta solicitud, conforme a
                la Ley 1581 de 2012 y a su{" "}
                <Link href="/tratamiento-de-datos" target="_blank" className="text-ink underline decoration-gold underline-offset-4">
                  Política de tratamiento de datos
                </Link>
                .
              </span>
            </label>
            {errors.privacyConsent && (
              <p id="privacyConsent-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-[#9b2c2c]">
                <CircleAlert aria-hidden className="size-3.5" />
                {errors.privacyConsent.message}
              </p>
            )}
          </div>

          {serverError && (
            <div role="alert" className="flex flex-col gap-4 border-l-2 border-[#9b2c2c] bg-paper p-5 text-sm sm:col-span-2">
              <p>{serverError}</p>
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold">
                <WhatsAppIcon className="size-4 text-gold-deep" /> Escribir por WhatsApp
              </a>
            </div>
          )}

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">Le responderemos por el medio que eligió. Sin compromiso.</p>
            <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className={buttonClasses({ className: "w-full sm:w-auto" })}>
              {isSubmitting ? (
                <>
                  <LoaderCircle aria-hidden className="size-4 animate-spin text-gold" />
                  Enviando…
                </>
              ) : (
                "Enviar mi caso"
              )}
            </button>
          </div>
        </m.form>
      )}
    </AnimatePresence>
  );
}
