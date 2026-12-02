import { useEffect, useState } from "react";
import { Link } from "@/components/ui/SlashLink";
import { CONSENT_EVENT, acceptAnalytics, denyAnalytics, readConsent } from "@/utils/consent";

// Analytics consent prompt. It renders nothing until the client has mounted and
// confirmed there is no stored answer, so the prerendered HTML and the first
// client render always match.
//
// Sit above the phone action bar (z-40, fixed to the bottom) so the two never
// overlap, and stay a quiet single card rather than a full-screen wall.
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setOpen(!readConsent());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!open) return null;

  const decide = (accept) => {
    if (accept) acceptAnalytics();
    else denyAnalytics();
    setOpen(false);
  };

  return (
    <aside
      role="region"
      aria-label="Analytics consent"
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-sm rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/98 dark:bg-gray-900/98 backdrop-blur shadow-2xl p-4 sm:p-5 motion-safe:animate-fade-in"
    >
      <p className="text-sm font-semibold mb-1">Analytics cookies?</p>
      <p className="text-xs leading-relaxed text-text-light/75 dark:text-text-dark/70">
        I use Google Analytics to see which pages and projects people find useful. Nothing is
        collected unless you agree, and you can change your mind any time.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => decide(true)}
          className="btn-primary px-4 py-2 text-sm"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          className="btn-outline px-4 py-2 text-sm"
        >
          No thanks
        </button>
        <Link
          to="/privacy"
          className="ml-auto text-xs text-text-light/65 dark:text-text-dark/60 underline-offset-4 hover:text-primary dark:hover:text-primary-light hover:underline transition-colors"
        >
          Privacy
        </Link>
      </div>
    </aside>
  );
}
