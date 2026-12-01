"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error" | "unconfigured">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (form.subject.trim().length < 3) next.subject = "Enter a short subject for your inquiry.";
    if (form.message.trim().length < 15) {
      next.message = "Share a brief message (at least 15 characters) about your website or role.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!hasEndpoint) {
      setStatus("unconfigured");
      setStatusMessage(
        "No external form endpoint (NEXT_PUBLIC_CONTACT_ENDPOINT) is configured yet. Use the direct email button below or configure Formspree/Web3Forms in .env.local."
      );
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(siteConfig.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error(`Endpoint returned HTTP ${response.status}`);
      }

      setStatus("sent");
      setStatusMessage("Inquiry delivered. Thank you—I will review your details and reply shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setStatusMessage(
        "The configured form endpoint could not accept this request. Please email directly using the address alongside the form."
      );
    }
  };

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    form.subject || "SEO / Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
      {!hasEndpoint && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-xl border border-amber-300/70 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Form Endpoint Not Configured Yet</p>
            <p className="mt-0.5 text-xs leading-relaxed">
              This form validates all fields locally, and sends live submissions once{" "}
              <code className="font-mono">NEXT_PUBLIC_CONTACT_ENDPOINT</code> is set in{" "}
              <code className="font-mono">.env.local</code>. Until then, you can also open a
              pre-filled email directly.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-[var(--ink-primary)]">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/70"
            />
            {errors.name && (
              <p id="error-name" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-[var(--ink-primary)]">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.in"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/70"
            />
            {errors.email && (
              <p id="error-email" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-[var(--ink-primary)]">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Technical SEO Audit / Portfolio Build / SEO Role Inquiry"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "error-subject" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/70"
          />
          {errors.subject && (
            <p id="error-subject" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-semibold text-[var(--ink-primary)]">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Share your website URL, goals, or the SEO/digital marketing role you are hiring for."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "error-message" : undefined}
            className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]/70"
          />
          {errors.message && (
            <p id="error-message" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        {status !== "idle" && statusMessage && (
          <div
            role="status"
            className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
              status === "sent"
                ? "border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
                : "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
            }`}
          >
            {status === "sent" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <p>{statusMessage}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary-glow inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {status === "submitting" ? "Sending..." : "Send Inquiry"}
          </button>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            {copiedEmail ? "Email Copied" : "Copy Email"}
          </button>
        </div>
      </form>
    </div>
  );
}
