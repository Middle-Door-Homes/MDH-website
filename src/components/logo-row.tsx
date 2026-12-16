import type React from "react";

/** Team experience logos in original colors, optically balanced, on one row from laptop widths up. */
const LOGOS = [
  { name: "Home Partners of America", file: "home-partners.svg", h: 22, m: 1.55 },
  { name: "Invitation Homes", file: "invitation-homes.svg", h: 18, m: 1.55 },
  { name: "Morgan Stanley", file: "morgan-stanley.svg", h: 17, m: 2.1 },
  { name: "LaSalle Investment Management", file: "lasalle.svg", h: 18, m: 1.45 },
  { name: "BCG", file: "bcg.svg", h: 17, m: 1.35 },
  { name: "CBRE", file: "cbre.svg", h: 16, m: 1.3 },
  { name: "Landis", file: "landis.png", h: 20, m: 1.2 },
  { name: "Real Foundations", file: "real-foundations.svg", h: 22, m: 1.25 },
  { name: "Google", file: "google-wordmark.svg", h: 19, m: 1.4 },
  { name: "Stanford Business School", file: "stanford.svg", h: 21, m: 1.3 },
  { name: "Harvard University", file: "harvard.svg", h: 20, m: 1.6 },
];

export function LogoRow({ align = "center" }: { align?: "center" | "start" }) {
  return (
    <div
      className={`grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-6 lg:flex-nowrap lg:justify-between lg:gap-x-4 ${align === "center" ? "sm:justify-center" : "sm:justify-start"}`}
    >
      {LOGOS.map((logo) => (
        <span key={logo.file} className="flex h-10 shrink items-center last:col-span-2 sm:h-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/logos/${logo.file}`}
            alt={logo.name}
            style={{ "--h": `${logo.h}px`, "--hm": `${Math.round(logo.h * logo.m)}px` } as React.CSSProperties}
            className="h-[var(--hm)] w-auto max-w-[160px] object-contain sm:h-[var(--h)] sm:max-w-[140px] lg:max-w-[9vw]"
          />
        </span>
      ))}
    </div>
  );
}
