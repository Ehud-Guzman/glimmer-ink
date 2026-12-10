import { useStudioTime } from "@/utils/studioTime";
import StatusDot from "./StatusDot";

// The live Busia clock in the two shapes the contact page needs:
//
//   variant="pill"   slots into the row of fact pills in the hero
//   variant="line"   second line of the Working Hours card
//
// The server renders the static opening hours and the real time swaps in after
// hydration, so the prerendered HTML, the first paint and crawlers all agree
// and there is nothing for hydration to complain about.
export default function StudioClock({ variant = "pill" }) {
  const { ready, open, pill, line } = useStudioTime();

  if (variant === "line") {
    return (
      <span className="inline-flex items-center gap-2">
        <StatusDot open={open} ready={ready} />
        {/* tabular-nums keeps the digits from nudging each other as they tick */}
        <span className="tabular-nums">{line}</span>
      </span>
    );
  }

  // No wrapper element: the caller already owns the <li> and its pill styling.
  return (
    <>
      <StatusDot open={open} ready={ready} />
      <span className="tabular-nums">{pill}</span>
    </>
  );
}
