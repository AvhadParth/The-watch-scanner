"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Check, X } from "lucide-react";
import { BRANDS_WE_BUY, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "../ui/icons";
import { useFieldErrors } from "../ui/useFieldErrors";

const CONDITIONS = ["Unworn, with stickers", "Excellent, barely worn", "Good, light signs of wear", "Worn, visible scratches", "Needs a service"];
const SETS = ["Box and papers", "Papers only", "Box only", "Watch only"];
const INTENTS = [
  { value: "Sell", hint: "A fixed price, paid once we agree" },
  { value: "Consign", hint: "We sell it for you" },
  { value: "Trade in", hint: "Put its value towards another watch" },
];
const MAX_PHOTOS = 6;
const YEARS = Array.from({ length: 2026 - 1969 + 1 }, (_, i) => String(2026 - i));

type Status = "idle" | "sending" | "sent" | "offline" | "error";

export function ValuationForm({ initialBrand = "", initialRef = "", initialIntent = "Sell" }: { initialBrand?: string; initialRef?: string; initialIntent?: string }) {
  const form = useRef<HTMLFormElement>(null);
  const live = useRef<HTMLParagraphElement>(null);
  const stepTwoHeading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [brandName, setBrandName] = useState(initialBrand);
  useFieldErrors(form, live);

  const knownBrand = BRANDS_WE_BUY.includes(initialBrand) || !initialBrand;
  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.url)), [photos]);

  const addPhotos = (files: FileList | null) => {
    if (!files) return;
    const next = [...files].filter((f) => f.type.startsWith("image/")).slice(0, MAX_PHOTOS - photos.length);
    setPhotos((prev) => [...prev, ...next.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
  };

  const continueToStep2 = () => {
    const fs = form.current?.querySelector<HTMLFieldSetElement>("#val-step-1");
    if (!fs) return;
    const fields = [...fs.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select, textarea")];
    const invalid = fields.filter((el) => !el.validity.valid);
    // Show every problem in this step at once, the way a submit would.
    invalid.forEach((el) => el.dispatchEvent(new Event("invalid")));
    const firstInvalid = invalid[0];
    if (firstInvalid) {
      firstInvalid.reportValidity();
      firstInvalid.focus();
      return;
    }
    setStep(2);
    requestAnimationFrame(() => stepTwoHeading.current?.focus());
  };

  const summaryText = () => {
    const f = form.current ? new FormData(form.current) : new FormData();
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const brand = get("brand") === "Another brand" ? get("otherBrand") || "Another brand" : get("brand");
    const lines = [
      "Hello, I'd like a valuation for my watch.",
      `I'd like to: ${get("intent") || "Sell"}`,
      `Brand: ${brand}`,
      `Model: ${get("model")}`,
      get("reference") && `Reference: ${get("reference")}`,
      get("year") && `Year: ${get("year")}`,
      get("condition") && `Condition: ${get("condition")}`,
      get("set") && `Comes with: ${get("set")}`,
      get("askingPrice") && `Asking price: AED ${get("askingPrice")}`,
      get("name") && `Name: ${get("name")}`,
      photos.length ? `I'll attach ${photos.length} photo${photos.length > 1 ? "s" : ""} here.` : "I'll send photos here.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 1) return continueToStep2();
    const data = new FormData(e.currentTarget);
    photos.forEach((p) => data.append("photos", p.file, p.file.name));
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/valuation", { method: "POST", body: data });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; connected?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus("sent");
        return;
      }
      setStatus(json.connected === false ? "offline" : "error");
      setMessage(json.error ?? "Your details did not send. Please try again, or continue on WhatsApp.");
    } catch {
      setStatus("error");
      setMessage("Your details did not send. Check your connection and try again, or continue on WhatsApp.");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-[0.5rem] bg-ivory p-7 text-ink sm:p-9" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-navy text-ivory">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h3 className="display mt-6 text-3xl">Thank you</h3>
        <p className="mt-3 text-ink-soft">
          We have the details of your {brandName && brandName !== "Another brand" ? `${brandName} ` : ""}watch. A specialist will come back to you with a valuation within 24 hours.
        </p>
        <ol className="mt-7 space-y-4 border-t border-stone pt-6 text-sm">
          <li>
            <span className="font-medium">Within 24 hours.</span> <span className="text-ink-soft">We reply with a valuation. You’re free to say no.</span>
          </li>
          <li>
            <span className="font-medium">At the boutique.</span> <span className="text-ink-soft">Bring the watch and your photo ID. We check it in person and agree the price.</span>
          </li>
          <li>
            <span className="font-medium">Done.</span> <span className="text-ink-soft">Get paid, consign it or trade up to a watch from our stock.</span>
          </li>
        </ol>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={onSubmit} className="rounded-[0.5rem] bg-ivory p-6 text-ink shadow-[0_40px_80px_-40px_rgb(0_16_48/0.5)] sm:p-8" aria-labelledby="val-title">
      <p ref={live} aria-live="polite" className="visually-hidden" />
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="val-title" className="heading text-2xl">
          Tell us about your watch
        </h2>
        <p className="tnum spec text-ink-soft" aria-live="polite">
          Step {step} of 2
        </p>
      </div>
      <div className="mt-3 h-px bg-stone" aria-hidden="true">
        <div className="h-px bg-navy transition-[width] duration-500 ease-[var(--ease-out-quint)]" style={{ width: step === 1 ? "50%" : "100%" }} />
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="hidden">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset id="val-step-1" hidden={step !== 1} className="mt-6 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">The watch</legend>
        <div className="sm:col-span-2">
          <label htmlFor="val-brand" className="mb-1.5 block text-sm font-medium">
            Brand
          </label>
          <select
            id="val-brand"
            name="brand"
            required
            className="field"
            defaultValue={knownBrand ? initialBrand : "Another brand"}
            data-error="val-brand-err"
            onChange={(e) => setBrandName(e.target.value)}
          >
            <option value="" disabled>
              Choose a brand
            </option>
            {BRANDS_WE_BUY.map((b) => (
              <option key={b}>{b}</option>
            ))}
            <option>Another brand</option>
          </select>
          <p id="val-brand-err" className="field-error">
            Choose the brand, or Another brand.
          </p>
        </div>
        {(brandName === "Another brand" || !knownBrand) && (
          <div className="sm:col-span-2">
            <label htmlFor="val-other" className="mb-1.5 block text-sm font-medium">
              Which brand?
            </label>
            <input id="val-other" name="otherBrand" className="field" defaultValue={knownBrand ? "" : initialBrand} required data-error="val-other-err" />
            <p id="val-other-err" className="field-error">
              Tell us the brand.
            </p>
          </div>
        )}
        <div>
          <label htmlFor="val-model" className="mb-1.5 block text-sm font-medium">
            Model
          </label>
          <input id="val-model" name="model" className="field" placeholder="e.g. Submariner Date" required autoComplete="off" data-error="val-model-err" />
          <p id="val-model-err" className="field-error">
            Enter the model.
          </p>
        </div>
        <div>
          <label htmlFor="val-ref" className="mb-1.5 block text-sm font-medium">
            Reference <span className="font-normal text-ink-soft">(if you have it)</span>
          </label>
          <input id="val-ref" name="reference" className="field tnum" placeholder="e.g. 126610LN" defaultValue={initialRef} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="val-year" className="mb-1.5 block text-sm font-medium">
            Year <span className="font-normal text-ink-soft">(roughly)</span>
          </label>
          <select id="val-year" name="year" className="field" defaultValue="">
            <option value="">Not sure</option>
            {YEARS.map((y) => (
              <option key={y}>{y}</option>
            ))}
            <option>Before 1969</option>
          </select>
        </div>
        <div>
          <label htmlFor="val-condition" className="mb-1.5 block text-sm font-medium">
            Condition
          </label>
          <select id="val-condition" name="condition" className="field" required defaultValue="" data-error="val-condition-err">
            <option value="" disabled>
              Choose one
            </option>
            {CONDITIONS.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <p id="val-condition-err" className="field-error">
            Choose the closest condition.
          </p>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium">What comes with it</legend>
          <div className="flex flex-wrap gap-2">
            {SETS.map((s, i) => (
              <label key={s} className="cursor-pointer">
                <input type="radio" name="set" value={s} defaultChecked={i === 0} className="peer sr-only" />
                <span className="inline-block rounded-full border border-navy/20 px-4 py-2 text-sm transition-colors peer-checked:border-navy peer-checked:bg-navy peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                  {s}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <p className="mb-1.5 text-sm font-medium" id="val-photos-label">
            Photos <span className="font-normal text-ink-soft">(up to {MAX_PHOTOS}: the dial, case back and side, in daylight)</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {photos.map((p, i) => (
              <div key={p.url} className="relative size-20 overflow-hidden rounded-[0.35rem] border border-stone bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Photo ${i + 1}: ${p.file.name}`} className="size-full object-cover" width={80} height={80} />
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(p.url);
                    setPhotos((prev) => prev.filter((x) => x.url !== p.url));
                  }}
                  className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-ivory/90 text-ink"
                  aria-label={`Remove photo ${i + 1}`}
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="grid size-20 cursor-pointer place-items-center rounded-[0.35rem] border border-dashed border-navy/30 text-ink-soft transition-colors hover:border-navy hover:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-navy">
                <span className="flex flex-col items-center gap-1 text-xs">
                  <Camera className="size-5" strokeWidth={1.4} aria-hidden="true" />
                  Add
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  aria-labelledby="val-photos-label"
                  onChange={(e) => {
                    addPhotos(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="val-ask" className="mb-1.5 block text-sm font-medium">
            Asking price in AED <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id="val-ask" name="askingPrice" inputMode="numeric" pattern="[\d,\.\s]*" className="field tnum" placeholder="It helps us give a realistic answer" data-error="val-ask-err" />
          <p id="val-ask-err" className="field-error">
            Use numbers only.
          </p>
        </div>
        <button type="button" onClick={continueToStep2} className="btn btn-primary w-full sm:col-span-2">
          Continue
        </button>
      </fieldset>

      <fieldset hidden={step !== 2} className="mt-6 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">You</legend>
        <h3 ref={stepTwoHeading} tabIndex={-1} className="text-lg font-medium outline-none sm:col-span-2">
          What would you like to do?
        </h3>
        <div className="grid gap-2 sm:col-span-2 sm:grid-cols-3" role="radiogroup" aria-label="What would you like to do?">
          {INTENTS.map((it) => (
            <label key={it.value} className="cursor-pointer">
              <input type="radio" name="intent" value={it.value} defaultChecked={it.value === initialIntent} required className="peer sr-only" />
              <span className="block h-full rounded-[0.5rem] border border-navy/20 p-4 transition-colors peer-checked:border-navy peer-checked:bg-navy peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                <span className="block font-medium">{it.value}</span>
                <span className="mt-1 block text-sm opacity-75">{it.hint}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="val-name" className="mb-1.5 block text-sm font-medium">
            Full name
          </label>
          <input id="val-name" name="name" className="field" autoComplete="name" required={step === 2} data-error="val-name-err" />
          <p id="val-name-err" className="field-error">
            Enter your name.
          </p>
        </div>
        <div>
          <label htmlFor="val-phone" className="mb-1.5 block text-sm font-medium">
            Phone or WhatsApp
          </label>
          <input id="val-phone" name="phone" type="tel" className="field tnum" autoComplete="tel" placeholder="+971" required={step === 2} pattern="[\d\s\+\-\(\)]{7,}" data-error="val-phone-err" />
          <p id="val-phone-err" className="field-error">
            Enter a phone number we can reach you on.
          </p>
        </div>
        <div>
          <label htmlFor="val-email" className="mb-1.5 block text-sm font-medium">
            Email <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input id="val-email" name="email" type="email" className="field" autoComplete="email" data-error="val-email-err" />
          <p id="val-email-err" className="field-error">
            Check the email address.
          </p>
        </div>

        {(status === "offline" || status === "error") && (
          <p role="alert" className="rounded-[0.35rem] border border-alert/30 bg-alert/5 p-4 text-sm text-alert sm:col-span-2">
            {message}
          </p>
        )}

        <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
          <button type="submit" className={`btn ${status === "offline" ? "btn-outline" : "btn-primary"}`} disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send for valuation"}
          </button>
          <a
            href={whatsappLink("Hello, I'd like a valuation for my watch.")}
            onClick={(e) => {
              e.currentTarget.href = whatsappLink(summaryText());
            }}
            target="_blank"
            rel="noopener"
            className={`btn ${status === "offline" ? "btn-primary" : "btn-outline"}`}
          >
            <WhatsAppIcon /> Continue on WhatsApp
          </a>
        </div>
        <div className="flex items-center justify-between gap-4 text-sm sm:col-span-2">
          <button type="button" onClick={() => setStep(1)} className="link-line">
            Back to the watch
          </button>
          <p className="text-ink-soft">No obligation to sell.</p>
        </div>
      </fieldset>
    </form>
  );
}
