import { useCallback, useEffect, useRef, useState } from "react";
import { Phone } from "lucide-react";
import { SITE_PHONE } from "@/data/schema";
import { useStudioTime } from "@/utils/studioTime";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import StatusDot from "./StatusDot";

const TEL = `tel:${SITE_PHONE}`;
const WHATSAPP = `https://wa.me/${SITE_PHONE.replace("+", "")}`;
const DISPLAY = "+254 746 527 253";
const RING_MS = 900;

// The one tile on this page that can do something a tile usually cannot: ring.
// Hovering or focusing the card shakes the handset, the badge says whether the
// desk in Busia is staffed right now, and pressing "Call now" rings once more
// before the dialler takes over. All of it is decoration around a plain tel:
// link, so the card works before hydration, without JavaScript and with motion
// switched off.
export default function CallCard({ delay = 0 }) {
  const { ready, open } = useStudioTime();
  const [ringing, setRinging] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const ring = useCallback(() => {
    clearTimeout(timer.current);
    setRinging(true);
    timer.current = setTimeout(() => setRinging(false), RING_MS);
  }, []);

  const badge = !ready ? "Hours" : open ? "Open now" : "Closed now";

  return (
    <div
      data-ringing={ringing ? "true" : "false"}
      style={{ "--fade-delay": `${delay}s` }}
      className="call-card card-fade-in bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-700 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400">
          <Phone className="call-ring h-5 w-5" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                open
                  ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300"
                  : "bg-gray-100 text-gray-600 dark:bg-gray-700/60 dark:text-gray-300"
              }`}
            >
              <StatusDot open={open} ready={ready} />
              {badge}
            </span>
          </div>

          <p className="font-mono text-sm font-medium tabular-nums text-gray-900 dark:text-white">
            {DISPLAY}
          </p>
          <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">
            {!ready
              ? "Calls and WhatsApp, Monday to Friday."
              : open
                ? "At my desk now — call any time."
                : "Off the clock — a message still lands."}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a
              href={TEL}
              onClick={ring}
              className="inline-flex items-center gap-1.5 rounded-lg bg-green-700 px-3 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-green-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call now
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-green-600 hover:text-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 dark:border-gray-600 dark:text-gray-200 dark:hover:border-green-400 dark:hover:text-green-300 dark:focus-visible:ring-offset-gray-800"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
