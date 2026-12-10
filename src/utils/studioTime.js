import { useMemo, useSyncExternalStore } from "react";

// When the desk in Busia is actually staffed, in East Africa Time (UTC+3, no
// daylight saving). Pinning the zone instead of reading the visitor's clock is
// the whole point: someone in Berlin or New York still sees whether a call would
// be answered right now. Nothing here touches data files, so the prerender
// script can import it in Node too.
export const OFFICE_HOURS = {
  timeZone: "Africa/Nairobi",
  zone: "EAT",
  town: "Busia",
  openHour: 8,
  closeHour: 17,
  // Three ways of saying the same thing, for the three places it is shown.
  label: "Mon–Fri, 8AM–5PM EAT",
  days: "Monday to Friday",
  hours: "8AM – 5PM EAT",
};

const MINUTE_MS = 60_000;

const WEEKDAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: OFFICE_HOURS.timeZone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

let current = { bucket: -1, snapshot: "" };

// The snapshot is a plain string ("Thu|9|05") and only changes once a minute.
// useSyncExternalStore compares it with ===, so React re-renders exactly when
// the displayed minute rolls over and stays quiet in between - however often
// the timer below fires.
function readSnapshot() {
  const bucket = Math.floor(Date.now() / MINUTE_MS);
  if (bucket === current.bucket) return current.snapshot;

  const parts = {};
  for (const part of clockFormat.formatToParts(new Date(bucket * MINUTE_MS))) {
    parts[part.type] = part.value;
  }

  // A few engines render midnight as "24" rather than "00".
  const hour = Number(parts.hour) % 24;

  current = { bucket, snapshot: `${parts.weekday}|${hour}|${parts.minute}` };
  return current.snapshot;
}

// Empty on the server, so the prerendered hours, the first client render and the
// crawler all agree; React swaps in the real time straight after hydration.
const readServerSnapshot = () => "";

const listeners = new Set();
let timer = null;

// One timer for every clock on the page, re-armed for the moment the displayed
// minute actually changes. Cheaper than ticking every second, and the minute
// rolls over on screen when the wall clock does rather than up to a second
// later. A backgrounded tab may fire late; the snapshot is read from Date.now()
// either way, so it is never wrong, only briefly stale.
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(
    () => {
      listeners.forEach((listener) => listener());
      schedule();
    },
    MINUTE_MS - (Date.now() % MINUTE_MS) + 20
  );
}

function subscribe(callback) {
  listeners.add(callback);
  if (!timer) schedule();

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      clearTimeout(timer);
      timer = null;
    }
  };
}

// Turns the snapshot into the two sentences the page needs. Everything stays
// short and true: open means the desk is staffed, closed always says when he is
// back rather than leaving the visitor to work it out.
function describe(snapshot) {
  if (!snapshot) {
    return {
      ready: false,
      clock: "",
      open: false,
      status: "",
      back: "",
      pill: OFFICE_HOURS.label,
      line: OFFICE_HOURS.hours,
    };
  }

  const [weekday, hour, minute] = snapshot.split("|");
  // en-GB drops the leading zero on the hour, and a clock that reads "9:05" next
  // to "17:00" looks broken, so pad both halves.
  const clock = `${hour.padStart(2, "0")}:${minute.padStart(2, "0")}`;
  const day = WEEKDAY[weekday] ?? 1;
  const minutes = Number(hour) * 60 + Number(minute);
  const opensAt = OFFICE_HOURS.openHour * 60;
  const closesAt = OFFICE_HOURS.closeHour * 60;
  const open = day >= 1 && day <= 5 && minutes >= opensAt && minutes < closesAt;

  let status;
  let back;

  if (open) {
    status = "at my desk";
  } else if (day === 6) {
    status = "weekend";
    back = "back Monday at 8AM";
  } else if (day === 0) {
    status = "weekend";
    back = "back tomorrow at 8AM";
  } else if (minutes < opensAt) {
    status = "opens 8AM";
    back = "opens at 8AM";
  } else {
    status = "offline";
    back = day === 5 ? "back Monday at 8AM" : "back tomorrow at 8AM";
  }

  return {
    ready: true,
    clock,
    open,
    status,
    back,
    // Pill for the hero (short), line for the hours card (says when he is back).
    pill: `${clock} ${OFFICE_HOURS.zone} · ${status}`,
    line: open
      ? `${clock} in ${OFFICE_HOURS.town} · ${status}`
      : `${clock} in ${OFFICE_HOURS.town} · ${back}`,
  };
}

export function useStudioTime() {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, readServerSnapshot);
  return useMemo(() => describe(snapshot), [snapshot]);
}
