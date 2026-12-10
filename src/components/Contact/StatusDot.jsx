// The little "is anyone there?" light shared by the hero clock and the phone
// tile. Green breathes while the desk is staffed, amber when it is not, grey
// until the live time arrives. The ping is decoration: the reduced-motion rule
// in index.css flattens it, and the colour still carries the meaning.
export default function StatusDot({ open = false, ready = true }) {
  const tone = !ready ? "bg-gray-400" : open ? "bg-green-500" : "bg-amber-500";

  return (
    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
      {ready && open && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-70" />
      )}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${tone}`} />
    </span>
  );
}
