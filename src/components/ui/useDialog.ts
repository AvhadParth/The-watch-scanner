"use client";

import { useEffect, useRef } from "react";

/** Keeps a native <dialog> (opened with showModal) in step with app state. */
export function useDialog<T extends HTMLDialogElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => onClose();
    d.addEventListener("close", handle);
    return () => d.removeEventListener("close", handle);
  }, [onClose]);
  return ref;
}

/** Light-dismiss for browsers without `closedby="any"`: a click on the backdrop closes. */
export function backdropClose(e: React.MouseEvent<HTMLDialogElement>) {
  if (e.target === e.currentTarget) e.currentTarget.close();
}
