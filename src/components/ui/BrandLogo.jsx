// The wordmark artwork is dark blue ink on a baked #FDFDFD plate - it has no
// alpha channel of its own - so on the dark theme it used to arrive as a white
// rectangle. That is why a white card was parked behind the logo in the header,
// mobile menu and footer, which read as a sticker on the near-black bar.
//
// Two files solve it without any card: the original plate in light mode, and
// logo-white.webp (scripts/make-logo-light.js) - the same artwork as white ink on
// transparency - in dark mode. Only one is displayed at a time, so only one is
// ever seen; the second is decorative, since the link already carries the name.
//
// The wrapper shrink-wraps the image so the seasonal Santa hat (season.css) can
// be positioned in percentages of the logo itself. Header, mobile menu and
// footer all render this component, so the three never drift apart again.
export default function BrandLogo({
  className = "",
  alt = "GlimmerInk Creations logo",
  eager = false,
}) {
  const loading = eager ? "eager" : "lazy";

  return (
    <span className="relative inline-flex">
      <img
        src="/images/logo-blue.webp"
        alt={alt}
        width="280"
        height="121"
        loading={loading}
        className={`w-auto object-contain dark:hidden ${className}`}
      />
      <img
        src="/images/logo-white.webp"
        alt=""
        width="280"
        height="121"
        loading={loading}
        className={`hidden w-auto object-contain dark:block ${className}`}
      />
      <span className="season-hat" aria-hidden="true" />
    </span>
  );
}
