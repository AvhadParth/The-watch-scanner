"use client";

import { useEffect, type RefObject } from "react";

/**
 * Keeps aria-invalid and aria-describedby in step with the browser's
 * :user-invalid state inside one form, so errors are shown and announced only
 * after someone has interacted with a field. A field opts in with
 * data-error="<id of its error message>". One polite live region announces an
 * error when a field is left; after a failed submit the browser moves focus to
 * the first invalid field, which reads its error.
 */
export function useFieldErrors(form: RefObject<HTMLFormElement | null>, live: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = form.current;
    if (!root) return;
    const announced = new WeakSet<Element>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const isField = (el: EventTarget | null): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
      el instanceof HTMLElement && el.matches("input, select, textarea") && Boolean(el.dataset.error);

    const link = (el: HTMLElement, shown: boolean) => {
      const id = el.dataset.error!;
      const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((x) => x && x !== id);
      if (shown) ids.push(id);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const sync = (el: EventTarget | null, announce = false) => {
      if (!isField(el)) return;
      let invalid = false;
      try {
        invalid = el.matches(":user-invalid");
      } catch {
        /* :user-invalid unsupported: fall back to the touched flag below */
      }
      // A field flagged by a submit or a "Continue" stays flagged until it is valid.
      if (!invalid && el.dataset.touched === "1" && !el.validity.valid) invalid = true;
      el.setAttribute("aria-invalid", String(invalid));
      link(el, invalid);
      if (invalid && announce && !announced.has(el) && live.current) {
        announced.add(el);
        const msg = document.getElementById(el.dataset.error!)?.textContent ?? "";
        const label = el.labels?.[0]?.textContent?.replace(/\s+/g, " ").trim() ?? "";
        clearTimeout(timer);
        live.current.textContent = "";
        timer = setTimeout(() => live.current && (live.current.textContent = `${label}: ${msg}`), 500);
      }
      if (!invalid) announced.delete(el);
    };

    root.querySelectorAll("input, select, textarea").forEach((el) => sync(el));
    const onBlur = (e: Event) => {
      if (e.target instanceof HTMLElement) e.target.dataset.touched = "1";
      sync(e.target, true);
    };
    const onInput = (e: Event) => sync(e.target);
    const onChange = (e: Event) => sync(e.target, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) {
        e.target.dataset.touched = "1";
        announced.add(e.target);
      }
      sync(e.target);
    };
    root.addEventListener("blur", onBlur, true);
    root.addEventListener("input", onInput);
    root.addEventListener("change", onChange, true);
    root.addEventListener("invalid", onInvalid, true);
    return () => {
      clearTimeout(timer);
      root.removeEventListener("blur", onBlur, true);
      root.removeEventListener("input", onInput);
      root.removeEventListener("change", onChange, true);
      root.removeEventListener("invalid", onInvalid, true);
    };
  }, [form, live]);
}
