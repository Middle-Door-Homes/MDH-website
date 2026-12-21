import { EXAMPLE, EXAMPLE_ASSUMPTIONS, EXAMPLE_CAVEAT, FOR_YOUR_CPA, FOUR_STEPS, WHAT_WE_DO } from "@/lib/copy";
import { DoorIcon } from "./ui";

const BRASS = "#b8894f";

/** The four steps of a step-down sale. `tone="dark"` for navy bands. */
export function FourSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-x-12 xl:grid-cols-4 xl:gap-x-10">
      {FOUR_STEPS.map((item) => (
        <div key={item.step} className="border-t-2 pt-6" style={{ borderColor: BRASS }}>
          <p className="font-display text-[2.2rem] leading-none lining-nums" style={{ color: BRASS }}>
            {item.step}
          </p>
          <p className={`font-display mt-4 text-[1.15rem] font-normal leading-snug ${dark ? "text-white" : "text-[var(--mdh-title)]"}`}>
            {item.title}
          </p>
          <p className={`mt-3 text-[0.93rem] leading-relaxed ${dark ? "text-white/75" : "text-[var(--mdh-ink)]"}`}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

/** The four "what we do" pillars from the worksheet and broker deck. */
export function WhatWeDo() {
  return (
    <div className="grid gap-x-12 gap-y-2 sm:grid-cols-2 xl:grid-cols-4">
      {WHAT_WE_DO.map((item, i) => (
        <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5">
          <p className="font-display text-[1.4rem] leading-none lining-nums" style={{ color: BRASS }}>
            {i + 1}
          </p>
          <h3 className="font-display mt-3 text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Three doors, as in the broker deck: traditional sale and keep managing (closed) either side of the step-down sale (open). */
export function Doors({ audience = "owner" }: { audience?: "owner" | "client" }) {
  const theirs = audience === "client" ? "their" : "your";
  const doors = [
    { label: "Traditional sale", body: "Full tax burden, market wait", mdh: false },
    { label: "Step-down sale", body: `More cash, on ${theirs} schedule`, mdh: true },
    { label: "Keep managing", body: "Still the landlord", mdh: false },
  ];
  return (
    <div className="grid border-y border-[var(--mdh-line)] md:grid-cols-3">
      {doors.map((door) => (
        <div
          key={door.label}
          className={`flex items-center gap-5 px-5 py-6 text-left md:flex-col md:gap-0 md:px-8 md:py-16 md:text-center ${
            door.mdh ? "bg-[var(--mdh-ink)]" : "border-b border-[var(--mdh-line)] md:border-b-0"
          }`}
        >
          <DoorIcon
            open={door.mdh}
            className={`h-12 w-9 shrink-0 md:h-20 md:w-14 ${door.mdh ? "text-[#b8894f]" : "text-[#9aa3ad]"}`}
          />
          <div>
            <p
              className={`text-[0.7rem] font-medium uppercase tracking-[0.2em] md:mt-5 ${door.mdh ? "" : "text-[var(--mdh-subtle)]"}`}
              style={door.mdh ? { color: BRASS } : undefined}
            >
              {door.label}
            </p>
            <p
              className={`font-display mt-1.5 text-[1.1rem] leading-snug md:mx-auto md:mt-4 md:max-w-[20ch] md:text-[1.25rem] xl:text-[1.35rem] ${
                door.mdh ? "text-white" : "text-[var(--mdh-title)]"
              }`}
            >
              {door.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The worksheet example as two stacked bars: cash to the owner and taxes.
 * Bar widths share one scale (the step-down total), so the extra cash reads at a glance.
 */
export function CashComparison() {
  const rows = [
    { label: "Traditional sale", ...EXAMPLE.traditional, mdh: false },
    { label: "Step-down sale with Middle Door Homes", ...EXAMPLE.stepDown, mdh: true },
  ];
  const max = Math.max(...rows.map((r) => r.cash + r.taxes));
  const pct = (n: number) => `${(n / max) * 100}%`;

  return (
    <div className="space-y-9">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-[var(--mdh-subtle)]">{r.label}</p>
            <p className="font-display shrink-0 text-[1.75rem] leading-none text-[var(--mdh-title)] lining-nums">${r.cash}K</p>
          </div>
          <div className="mt-4 flex h-3 w-full bg-[var(--mdh-title)]/5">
            <div className="h-full" style={{ width: pct(r.cash), background: r.mdh ? BRASS : "rgba(39,79,108,0.45)" }} />
            <div className="h-full bg-[#c9ced4]" style={{ width: pct(r.taxes) }} />
          </div>
          <p className="mt-2 text-[0.8rem] text-[var(--mdh-subtle)] lining-nums">
            Cash to you ${r.cash}K &middot; taxes ${r.taxes}K
          </p>
        </div>
      ))}
      <p className="text-[0.92rem] text-[var(--mdh-ink)]">
        <span className="font-display text-[1.35rem] lining-nums" style={{ color: BRASS }}>
          {EXAMPLE.uplift}
        </span>
        <span className="ml-3">
          estimated cash, about {EXAMPLE.difference} more. Estimated tax on profit: {EXAMPLE.taxRateStepDown}, vs.{" "}
          {EXAMPLE.taxRateTraditional} in a traditional sale.
        </span>
      </p>
      <div>
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[var(--mdh-subtle)]">
          Step-down cash by year, after tax
        </p>
        <div className="mt-3 grid grid-cols-5 divide-x divide-[var(--mdh-line)] border-y border-[var(--mdh-line)] lining-nums">
          {EXAMPLE.byYear.map((y) => (
            <div key={y.label} className="flex flex-col px-1 py-3 text-center sm:px-2">
              <p className="text-[0.68rem] leading-tight text-[var(--mdh-subtle)] sm:text-[0.72rem]">{y.label}</p>
              {y.note ? <p className="text-[0.6rem] leading-tight text-[var(--mdh-muted)] sm:text-[0.66rem]">{y.note}</p> : null}
              <p className="font-display mt-auto pt-1.5 text-[1rem] leading-none text-[var(--mdh-title)] sm:text-[1.1rem]">+${y.cash}K</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-right text-[0.8rem] text-[var(--mdh-subtle)] lining-nums">
          Total <span className="font-medium text-[var(--mdh-title)]">{EXAMPLE.total}</span>
        </p>
      </div>
      <details className="group text-[0.75rem] leading-relaxed text-[var(--mdh-muted)] sm:hidden">
        <summary className="cursor-pointer list-none text-[0.8rem] font-medium text-[var(--mdh-title)] [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">See assumptions +</span>
          <span className="hidden group-open:inline">Hide assumptions &minus;</span>
        </summary>
        <Assumptions className="mt-2" />
      </details>
      <Assumptions className="hidden text-[0.75rem] leading-relaxed text-[var(--mdh-muted)] sm:block" />
    </div>
  );
}

function Assumptions({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p>Assumptions, from a recent owner worksheet:</p>
      <ul className="mt-1.5 space-y-1">
        {EXAMPLE_ASSUMPTIONS.map((a) => (
          <li key={a.label}>
            <span className="font-medium text-[var(--mdh-subtle)]">{a.label}:</span> {a.text}
          </li>
        ))}
      </ul>
      <p className="mt-1.5">{EXAMPLE_CAVEAT}</p>
    </div>
  );
}

const COMPARISON_ROWS = [
  { label: "When you get cash", traditional: "All at once, at the sale", stepDown: "Part on day one, typically up to 20-30%, the rest from year 3, on your schedule" },
  { label: "How your gain is taxed", traditional: "All in one tax year", stepDown: "In the year you take each payment, so your CPA can time it" },
  { label: "Upside from improvements", traditional: "Goes to the buyer", stepDown: "You keep your starting value plus a share of the value we add" },
  { label: "Landlord work until you're out", traditional: "Yours, until the sale", stepDown: "None, from day one" },
  { label: "Who decides when the building sells", traditional: "You, at today's value", stepDown: "You, after we've improved it" },
  { label: `Example: ${EXAMPLE.valueToday} building`, traditional: `Est. $${EXAMPLE.traditional.cash}K cash`, stepDown: `Est. $${EXAMPLE.stepDown.cash}K cash (${EXAMPLE.uplift})` },
];

/** Traditional sale vs. step-down sale, row by row. */
export function ComparisonTable() {
  return (
    <>
    <div className="divide-y divide-[var(--mdh-line)] border-y border-[var(--mdh-line)] md:hidden">
      {COMPARISON_ROWS.map((row) => (
        <div key={row.label} className="py-5">
          <p className="font-display text-[1.1rem] leading-snug text-[var(--mdh-title)]">{row.label}</p>
          <dl className="mt-3 grid gap-3 text-[0.93rem] leading-relaxed">
            <div>
              <dt className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[var(--mdh-subtle)]">Traditional sale</dt>
              <dd className="mt-0.5 text-[var(--mdh-ink)]">{row.traditional}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] font-medium uppercase tracking-[0.14em]" style={{ color: BRASS }}>Step-down sale</dt>
              <dd className="mt-0.5 font-medium text-[var(--mdh-title)]">{row.stepDown}</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
    <div className="hidden md:block">
      <table className="w-full text-[0.9rem]">
        <thead>
          <tr className="border-b border-[var(--mdh-line)]">
            <th className="w-[30%] pb-3 pr-4 text-left" />
            <th className="pb-3 pr-4 text-left text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[var(--mdh-subtle)]">
              Traditional sale
            </th>
            <th className="pb-3 text-left text-[0.72rem] font-medium uppercase tracking-[0.14em]" style={{ color: BRASS }}>
              Step-down sale
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--mdh-line)]">
          {COMPARISON_ROWS.map((row) => (
            <tr key={row.label}>
              <td className="py-3.5 pr-4 font-medium text-[var(--mdh-title)]">{row.label}</td>
              <td className="py-3.5 pr-4 text-[var(--mdh-ink)]">{row.traditional}</td>
              <td className="py-3.5 font-medium text-[var(--mdh-title)]">{row.stepDown}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

function Box({ title, note, accent }: { title: string; note: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-4 py-3 text-center ${accent ? "border-[#b8894f] bg-[#b8894f]/10" : "border-[var(--mdh-line)] bg-white"}`}
    >
      <p className="text-[0.92rem] font-medium text-[var(--mdh-title)]">{title}</p>
      <p className="mt-0.5 text-[0.78rem] text-[var(--mdh-subtle)]">{note}</p>
    </div>
  );
}

function Down() {
  return <div className="mx-auto h-5 w-px bg-[var(--mdh-line)]" aria-hidden />;
}

/** Worksheet page 2: who owns what, today and after partnering with Middle Door Homes. */
export function OwnershipDiagram() {
  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <p className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-[var(--mdh-subtle)]">Today</p>
        <Box title="You" note="own the building" />
        <Down />
        <Box title="The building" note="owned and managed by you" />
      </div>
      <div>
        <p className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.18em]" style={{ color: BRASS }}>
          Partnering with Middle Door Homes
        </p>
        <Box title="You" note="100% owner (day one)" />
        <Down />
        <Box title="A new LLC" note="owned by you" accent />
        <Down />
        <div className="grid grid-cols-2 gap-3">
          <Box title="The building" note="held by the LLC" />
          <Box title="Middle Door Homes" note="operates and improves" />
        </div>
      </div>
    </div>
  );
}

/** "For your CPA": structure, equity, and role and timing, in the brief's exact words. */
export function ForYourCpa() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {FOR_YOUR_CPA.map((item) => (
        <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5">
          <p className="text-[0.78rem] font-medium uppercase tracking-[0.15em] text-[var(--mdh-subtle)]">{item.title}</p>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}
