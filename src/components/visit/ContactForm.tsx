"use client";

import { useRef } from "react";
import { STORE_ORIGIN } from "@/lib/site";
import { useFieldErrors } from "../ui/useFieldErrors";

const SUBJECTS = ["A watch in stock", "Book a private viewing", "Find a watch for me", "Sell or trade in a watch", "Servicing", "Something else"];

/**
 * Posts to the store's own Shopify contact form (/contact, form_type=contact),
 * the same endpoint the live site's form uses, so messages keep arriving in the
 * store's inbox. Shopify may show its own spam check before confirming.
 */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const live = useRef<HTMLParagraphElement>(null);
  useFieldErrors(form, live);

  return (
    <form ref={form} method="post" action={`${STORE_ORIGIN}/contact#contact_form`} acceptCharset="UTF-8" className="grid gap-5 rounded-[0.5rem] bg-ivory p-6 sm:grid-cols-2 sm:p-9">
      <p ref={live} aria-live="polite" className="visually-hidden" />
      <input type="hidden" name="form_type" value="contact" />
      <input type="hidden" name="utf8" value="✓" />
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">
          Full name
        </label>
        <input id="c-name" name="contact[name]" className="field" autoComplete="name" required data-error="c-name-err" />
        <p id="c-name-err" className="field-error">
          Enter your name.
        </p>
      </div>
      <div>
        <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">
          Email address
        </label>
        <input id="c-email" name="contact[email]" type="email" className="field" autoComplete="email" required data-error="c-email-err" />
        <p id="c-email-err" className="field-error">
          Enter an email address we can reply to.
        </p>
      </div>
      <div>
        <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium">
          Phone number <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <input id="c-phone" name="contact[phone]" type="tel" className="field tnum" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium">
          Subject
        </label>
        <select id="c-subject" name="contact[subject]" className="field" defaultValue={SUBJECTS[0]}>
          {SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-body" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea id="c-body" name="contact[body]" rows={6} className="field min-h-36 resize-y [field-sizing:content]" required data-error="c-body-err" />
        <p id="c-body-err" className="field-error">
          Write a short message.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-sm text-ink-soft">Sent securely through our store.</p>
        <button type="submit" className="btn btn-primary">
          Send message
        </button>
      </div>
    </form>
  );
}
