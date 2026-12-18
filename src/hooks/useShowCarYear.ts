import { useEffect, useState } from "react";

// ─── "Shfaq vitin e makinës" (admin-managed) ─────────────────────────────────
// Setting `fleet_show_year` (Admin → Cilësimet → Rezervimi), served from
// /api/settings/public. "false" hides the car's year on the public site; any
// other value (or unset) shows it. Last-known value is mirrored to localStorage
// so the year doesn't flash in/out on the next visit.

const STORAGE_KEY = "rct_show_car_year";

function readCache(): boolean {
  try {
    return typeof localStorage === "undefined" || localStorage.getItem(STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

let resolved: boolean = readCache();
let fetched = false;
let inFlight: Promise<void> | null = null;
const subscribers = new Set<() => void>();

function fetchSetting(): Promise<void> {
  if (fetched) return Promise.resolve();
  if (inFlight) return inFlight;
  inFlight = (async () => {
    try {
      const res = await fetch("/api/settings/public", { cache: "no-store" });
      if (!res.ok) return;
      const j = await res.json();
      const next = !(j && j.fleet_show_year === "false");
      fetched = true;
      try { localStorage.setItem(STORAGE_KEY, String(next)); } catch { /* ignore */ }
      if (next !== resolved) {
        resolved = next;
        subscribers.forEach((cb) => { try { cb(); } catch { /* ignore */ } });
      }
    } catch {
      /* keep cached value */
    } finally {
      inFlight = null;
    }
  })();
  return inFlight;
}

/** true when the car's year should be shown on the public site. */
export function useShowCarYear(): boolean {
  const [show, setShow] = useState<boolean>(resolved);
  useEffect(() => {
    const sync = () => setShow(resolved);
    subscribers.add(sync);
    fetchSetting().then(sync);
    return () => { subscribers.delete(sync); };
  }, []);
  return show;
}

/** Removes an empty "()" left behind when the year is blanked out of a template. */
export function stripEmptyYear(text: string): string {
  return text.replace(/\s*\(\s*\)/g, "").replace(/ {2,}/g, " ").trim();
}
