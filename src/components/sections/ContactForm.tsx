"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent } from "react";
import { enquirySummary, treatmentOptions, validateContact, type ContactPayload, type FieldErrors } from "@/lib/contact";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";

type Status = "idle" | "submitting" | "success" | "unavailable" | "error";

interface Props {
  whatsappNumber: string;
  email: string;
  privacyHref: string;
}

const inputCls =
  "peer w-full rounded-none border-0 border-b border-line bg-transparent px-0 pt-6 pb-2.5 text-base text-ink transition-colors placeholder:text-transparent focus:border-brand-800 focus:ring-0 focus:outline-none aria-[invalid=true]:border-red-600";
const labelCls =
  "pointer-events-none absolute top-0 left-0 text-[0.6875rem] font-medium tracking-[0.16em] text-subtle uppercase transition-colors peer-focus:text-brand-800";

export function ContactForm({ whatsappNumber, email, privacyHref }: Props) {
  const id = useId();
  const [treatment, setTreatment] = useState("");

  // Pre-select the treatment from ?treatment=… without opting the page out of static rendering.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("treatment") ?? "";
    if (treatmentOptions.some((o) => o.value === value)) setTreatment(value);
  }, []);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [summary, setSummary] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Partial<ContactPayload> = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      treatment: String(fd.get("treatment") ?? "") as ContactPayload["treatment"],
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      company: String(fd.get("company") ?? ""),
    };

    const { data, errors: clientErrors } = validateContact(payload);
    setErrors(clientErrors);
    if (!data) {
      const first = Object.keys(clientErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setSummary(enquirySummary(data));
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: FieldErrors };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
        setTreatment("");
      } else if (json.error === "validation" && json.fields) {
        setErrors(json.fields);
        setStatus("idle");
      } else if (json.error === "not_configured") {
        setStatus("unavailable");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-6 py-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-800">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="display-md text-ink">Thank you — we have received your request.</h3>
        <p className="lead">Our patient coordinators will get back to you shortly with the next steps for your consultation.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline">
          Send another message
        </button>
      </div>
    );
  }

  const fallback = status === "unavailable" || status === "error";
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent(summary)}`;

  const field = (name: keyof ContactPayload) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });
  const err = (name: keyof ContactPayload) =>
    errors[name] ? (
      <p id={`${id}-${name}-error`} className="mt-2 text-xs text-red-700">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div className="relative">
        <input {...field("name")} type="text" autoComplete="name" required placeholder="Full name" className={inputCls} />
        <label htmlFor={`${id}-name`} className={labelCls}>
          Full name *
        </label>
        {err("name")}
      </div>
      <div className="relative">
        <input {...field("email")} type="email" autoComplete="email" required placeholder="Email" className={inputCls} />
        <label htmlFor={`${id}-email`} className={labelCls}>
          Email address *
        </label>
        {err("email")}
      </div>
      <div className="relative">
        <input {...field("phone")} type="tel" autoComplete="tel" placeholder="Phone" className={inputCls} />
        <label htmlFor={`${id}-phone`} className={labelCls}>
          Phone / WhatsApp
        </label>
        {err("phone")}
      </div>
      <div className="relative">
        <select {...field("treatment")} value={treatment} onChange={(e) => setTreatment(e.target.value)} className={`${inputCls} appearance-none pr-8`}>
          <option value="">Select a treatment</option>
          {treatmentOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <label htmlFor={`${id}-treatment`} className={labelCls}>
          Treatment interest
        </label>
        <Icon name="chevronDown" className="pointer-events-none absolute right-0 bottom-3 size-4 text-subtle" />
      </div>
      <div className="relative sm:col-span-2">
        <textarea {...field("message")} rows={4} required placeholder="Message" className={`${inputCls} resize-y`} />
        <label htmlFor={`${id}-message`} className={labelCls}>
          Tell us about your case *
        </label>
        {err("message")}
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            {...field("consent")}
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 rounded-xs border-line accent-brand-800"
          />
          <span>
            I agree that Navident may contact me about my enquiry, as described in the{" "}
            <Link href={privacyHref} className="text-brand-800 underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err("consent")}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "submitting"} className="btn btn-primary disabled:cursor-wait disabled:opacity-70">
          {status === "submitting" ? "Sending…" : "Send Message"}
          <Icon name="arrow" className="arrow" />
        </button>
        <p className="text-xs text-subtle">Free, no-obligation consultation.</p>
      </div>

      {fallback ? (
        <div role="alert" className="rounded-sm border border-brand-800/20 bg-brand-50 p-6 sm:col-span-2">
          <p className="text-sm font-medium text-ink">
            {status === "unavailable"
              ? "Online form submission is not active yet. Your message has not been sent."
              : "Something went wrong and your message was not sent."}
          </p>
          <p className="mt-1 text-sm text-muted">Send the same details in one tap instead:</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp min-h-11">
              <WhatsAppIcon className="size-4" /> Send via WhatsApp
            </a>
            <a href={mailHref} className="btn btn-outline min-h-11">
              <Icon name="mail" /> Send via email
            </a>
          </div>
        </div>
      ) : null}
    </form>
  );
}
