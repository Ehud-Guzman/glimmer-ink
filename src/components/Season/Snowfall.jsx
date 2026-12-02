import { useEffect, useMemo, useState } from "react";

// Gentle CSS snowfall. Every flake animates transform only, so it stays on the
// compositor and costs the main thread nothing. It is loaded lazily, only in
// season, waits for the browser to be idle so it can never touch LCP or input
// delay, and skips itself for people and devices that would not enjoy it.

const prefersCalm = () => {
  const connection = navigator.connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    connection?.saveData === true ||
    (navigator.deviceMemory !== undefined && navigator.deviceMemory < 2)
  );
};

const random = (min, max) => min + Math.random() * (max - min);

const makeFlakes = (count) =>
  Array.from({ length: count }, () => {
    const size = random(1.8, 4.6);
    // Bigger flakes are "closer": they fall faster, sway wider and look brighter.
    const depth = (size - 1.8) / 2.8;
    return {
      near: size > 3.9,
      x: `${random(0, 100).toFixed(1)}%`,
      size: `${size.toFixed(1)}px`,
      duration: `${(random(30, 44) - depth * 16).toFixed(1)}s`,
      sway: `${random(3, 5).toFixed(1)}s`,
      delay: `${(-random(0, 40)).toFixed(1)}s`,
      drift: `${(10 + depth * 20 + random(0, 10)).toFixed(0)}px`,
      opacity: (0.22 + depth * 0.4).toFixed(2),
    };
  });

export default function Snowfall() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersCalm()) return undefined;

    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 1200);
    return () => window.clearTimeout(id);
  }, []);

  // Quiet snowfall: a light drift, not a blizzard. Fewer flakes on phones.
  // Generated once on the client (this never renders on the server).
  const flakes = useMemo(
    () => (ready ? makeFlakes(window.matchMedia("(max-width: 639px)").matches ? 12 : 22) : []),
    [ready]
  );

  if (!ready) return null;

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <i
          key={index}
          className={flake.near ? "near" : undefined}
          style={{
            "--x": flake.x,
            "--s": flake.size,
            "--d": flake.duration,
            "--sway": flake.sway,
            "--delay": flake.delay,
            "--dx": flake.drift,
            "--o": flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
