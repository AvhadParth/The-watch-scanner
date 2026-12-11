"use client";

import { useCallback, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { FacetGroup } from "@/lib/catalog";
import { useFilters } from "./FilterState";
import { useDialog } from "../ui/useDialog";

const OPEN_BY_DEFAULT = new Set(["brand", "price", "condition", "availability"]);

function FacetList({ groups, idPrefix }: { groups: FacetGroup[]; idPrefix: string }) {
  const { toggle, isSelected } = useFilters();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {groups.map((g) => {
        const many = g.values.length > 8;
        const shown = many && !expanded[g.key] ? g.values.slice(0, 8) : g.values;
        const activeCount = g.values.filter((v) => v.selected).length;
        return (
          <details key={g.key} open={OPEN_BY_DEFAULT.has(g.key) || activeCount > 0} className="group py-1">
            <summary className="flex items-center justify-between py-3.5 text-sm font-semibold">
              <span>
                {g.label}
                {activeCount > 0 && <span className="spec ml-2 rounded-full bg-navy px-1.5 py-0.5 text-ivory">{activeCount}</span>}
              </span>
              <span className="chev text-lg font-light leading-none" aria-hidden="true">
                +
              </span>
            </summary>
            <fieldset className="pb-4">
              <legend className="sr-only">{g.label}</legend>
              <ul className="space-y-1">
                {shown.map((v) => {
                  const id = `${idPrefix}-${g.key}-${v.value}`.replace(/[^a-zA-Z0-9_-]/g, "_");
                  return (
                    <li key={v.value}>
                      <label htmlFor={id} className={`flex cursor-pointer items-center gap-3 rounded py-1.5 text-sm ${v.count === 0 && !v.selected ? "opacity-40" : ""}`}>
                        <input
                          id={id}
                          type="checkbox"
                          className="check"
                          name={g.key}
                          value={v.value}
                          checked={isSelected(g.key, v.value)}
                          disabled={v.count === 0 && !v.selected}
                          onChange={() => toggle(g.key, v.value)}
                        />
                        <span className="flex-1">{v.label}</span>
                        <span className="tnum spec text-ink-faint">{v.count}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {many && (
                <button type="button" className="spec link-line mt-3" onClick={() => setExpanded((e) => ({ ...e, [g.key]: !e[g.key] }))} aria-expanded={!!expanded[g.key]}>
                  {expanded[g.key] ? "Show fewer" : `Show all ${g.values.length}`}
                </button>
              )}
            </fieldset>
          </details>
        );
      })}
    </div>
  );
}

export function FilterSidebar({ groups }: { groups: FacetGroup[] }) {
  return (
    <aside aria-label="Filters" className="max-lg:hidden">
      <div className="sticky top-[calc(var(--header-h)+1rem)] max-h-[calc(100dvh-var(--header-h)-2rem)] overflow-y-auto pb-8 pr-2 [scrollbar-width:thin]">
        <FacetList groups={groups} idPrefix="side" />
      </div>
    </aside>
  );
}

export function MobileFilters({ groups, total }: { groups: FacetGroup[]; total: number }) {
  const [open, setOpen] = useState(false);
  const onClose = useCallback(() => setOpen(false), []);
  const ref = useDialog<HTMLDialogElement>(open, onClose);
  const { clear, pending } = useFilters();
  const active = groups.reduce((n, g) => n + g.values.filter((v) => v.selected).length, 0);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline btn-sm lg:hidden" aria-haspopup="dialog">
        <SlidersHorizontal className="size-4" strokeWidth={1.5} aria-hidden="true" />
        Filters{active > 0 && ` (${active})`}
      </button>
      <dialog ref={ref} className="sheet" aria-labelledby="mf-title" {...({ closedby: "any" } as Record<string, string>)}>
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-center justify-between border-b border-stone px-5 py-4">
            <h1 id="mf-title" className="heading text-2xl">
              Filters
            </h1>
            <button type="button" onClick={onClose} className="icon-btn" aria-label="Close filters">
              <X className="size-5" strokeWidth={1.4} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5">
            <FacetList groups={groups} idPrefix="sheet" />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t border-stone p-4">
            <button type="button" onClick={clear} className="btn btn-outline" disabled={active === 0}>
              Clear all
            </button>
            <button type="button" onClick={onClose} className="btn btn-primary">
              {pending ? "Updating…" : `Show ${total} watches`}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function ActiveFilters({ active }: { active: { key: string; value: string; label: string }[] }) {
  const { toggle, clear } = useFilters();
  if (!active.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-2" aria-label="Active filters">
      {active.map((a) => (
        <li key={`${a.key}-${a.value}`}>
          <button
            type="button"
            onClick={() => toggle(a.key, a.value)}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy/[0.06] py-1.5 pl-3 pr-2 text-xs font-medium hover:bg-navy/10"
            aria-label={`Remove filter ${a.label}`}
          >
            {a.label}
            <X className="size-3" aria-hidden="true" />
          </button>
        </li>
      ))}
      <li>
        <button type="button" onClick={clear} className="spec link-line ml-1">
          Clear all
        </button>
      </li>
    </ul>
  );
}

export function SortSelect({ value, options }: { value: string; options: readonly { key: string; label: string }[] }) {
  const { set } = useFilters();
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="spec text-ink-soft max-sm:sr-only">
        Sort by
      </label>
      <select id="sort" value={value} onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)} className="field min-h-10 w-auto py-1.5 text-sm">
        {options.map((o) => (
          <option key={o.key} value={o.key}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
