"use client";

import { FormEvent, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

type ContactFormProps = {
  location: string;
  submitLabel?: string;
  subject?: string;
  buttonVariant?: "primary" | "light";
};

type FormStatus = {
  type: "idle" | "error" | "success";
  message: string;
};

const recipientEmail = "bhavya@sentinelgradient.com";

export function ContactForm({
  location,
  submitLabel = "Submit Inquiry",
  subject = "Sentinel Gradient Collaboration Inquiry",
  buttonVariant = "primary",
}: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>({ type: "idle", message: "" });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const organization = String(formData.get("organization") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please provide your name, email, and message before submitting.",
      });
      return;
    }

    const body = [
      `Name: ${name}`,
      `Organization: ${organization || "Not provided"}`,
      `Email: ${email}`,
      `Source: ${location}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
    setStatus({
      type: "success",
      message: "Your email client has opened with the inquiry details. You can also reach us directly at bhavya@sentinelgradient.com.",
    });
  }

  // Presentational only: which fields hold a value (drives index colour and the progress glyph).
  const [filled, setFilled] = useState<Record<string, boolean>>({});
  const trackFill = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    if (!target.name) return;
    const has = target.value.trim().length > 0;
    setFilled((prev) => (prev[target.name] === has ? prev : { ...prev, [target.name]: has }));
  };
  const requiredFilled = ["name", "email", "message"].filter((n) => filled[n]).length;

  const field = (index: string, label: string, name: string, control: ReactNode, wide = false) => (
    <label className={wide ? "sheet-field sheet-field--wide" : "sheet-field"} data-filled={filled[name] ? "true" : undefined}>
      <span className="sheet-field__label">
        <span className="index" aria-hidden="true">
          {index}
        </span>
        {label}
      </span>
      <span className="sheet-field__control">{control}</span>
    </label>
  );

  return (
    <form className="inquiry-sheet" onSubmit={handleSubmit} onInput={trackFill} onReset={() => setFilled({})} noValidate>
      <div className="inquiry-sheet__head" aria-hidden="true">
        <span>Inquiry record</span>
        <svg className="progress-glyph" viewBox="0 0 64 24" data-step={requiredFilled}>
          <path d="M2 4c10 0 14 6 20 6s10-6 20-6 14 6 20 6" />
          <path d="M2 12c10 0 14 4 20 4s10-4 20-4 14 4 20 4" />
          <path d="M2 20c10 0 14 2 20 2s10-2 20-2 14 2 20 2" />
          <circle cx={8 + requiredFilled * 16} cy={4 + requiredFilled * 5.5} r="2.5" />
        </svg>
      </div>
      <div className="inquiry-sheet__grid">
        {field("01", "Name", "name", <input className="form-field" name="name" type="text" autoComplete="name" required />)}
        {field("02", "Email", "email", <input className="form-field" name="email" type="email" autoComplete="email" required />)}
        {field(
          "03",
          "Organization",
          "organization",
          <input className="form-field" name="organization" type="text" autoComplete="organization" />,
          true,
        )}
        {field("04", "Message", "message", <textarea className="form-field form-textarea" name="message" required />, true)}
      </div>
      {status.type !== "idle" ? (
        <p
          className={status.type === "success" ? "form-status" : "form-status form-status--error"}
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
      ) : null}
      <Button type="submit" variant={buttonVariant} eventName="contact_form_submit" eventParams={{ location }}>
        {submitLabel}
      </Button>
    </form>
  );
}
