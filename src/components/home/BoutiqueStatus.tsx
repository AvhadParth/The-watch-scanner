"use client";

import { useSyncExternalStore } from "react";

/* Boutique hours in Dubai time (UTC+4, no daylight saving). Sunday is day 0. */
const HOURS: Record<number, [number, number]> = { 0: [13, 18], 1: [11, 19], 2: [11, 19], 3: [11, 19], 4: [11, 19], 5: [11, 19], 6: [11, 19] };
const DUBAI_OFFSET_MIN = 4 * 60;

const subscribe = (cb: () => void) => {
  const t = window.setInterval(cb, 20_000);
  return () => window.clearInterval(t);
};
const minuteNow = () => Math.floor(Date.now() / 60_000);

function describe(minute: number) {
  const d = new Date((minute + DUBAI_OFFSET_MIN) * 60_000);
  const day = d.getUTCDay();
  const mins = d.getUTCHours() * 60 + d.getUTCMinutes();
  const [open, close] = HOURS[day];
  const time = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  if (mins >= open * 60 && mins < close * 60) return { open: true, time, line: `Open now, until ${close}:00` };
  if (mins < open * 60) return { open: false, time, line: `Closed, opens today at ${open}:00` };
  return { open: false, time, line: `Closed, opens tomorrow at ${HOURS[(day + 1) % 7][0]}:00` };
}

/** Live "open now" line and the local time in Dubai. Renders nothing on the server, so it never shows a stale state. */
export function BoutiqueStatus({ className = "" }: { className?: string }) {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  if (minute === null) return <p className={className}>&nbsp;</p>;
  const s = describe(minute);
  return (
    <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      <span className="inline-flex items-center gap-2">
        <span className={`size-2 rounded-full ${s.open ? "bg-[#3f9b6b]" : "bg-ink-faint"}`} aria-hidden="true" />
        {s.line}
      </span>
      <span className="tnum opacity-70">
        <span className="sr-only">Local time in </span>Dubai {s.time}
      </span>
    </p>
  );
}

