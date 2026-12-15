import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import {
  CashComparison,
  ComparisonTable,
  Disclaimer,
  FourSteps,
  OwnershipDiagram,
  WhatWeDo,
} from "@/components/step-down";
import { CASH_OUT_TERMS, EXAMPLE, HOW_MDH_IS_PAID, TAX_CALLOUT, UPLIFT_RANGE } from "@/lib/copy";

export const metadata: Metadata = {
  title: "How a Step-Down Sale Works",
  description:
    "A step-down sale lets you take part of your cash on day one and the rest on your schedule, while we improve your building. See how it compares with a traditional sale.",
  alternates: { canonical: "/how-it-works" },
};

const ECONOMICS = [
  {
    title: "Your starting value stays yours",
    body: "We agree on your building's starting value up front. It stays yours, and we never take your existing equity.",
  },
  {
    title: "How Middle Door Homes is paid",
    body: HOW_MDH_IS_PAID,
  },
  {
    title: "Cash flow on your stake",
    body: "After loan payments and our annual fee, cash flow is paid on the stake each of us holds. You start with 100% ownership, and your stake goes down as you cash out.",
  },
  {
    title: "You decide when it's sold",
    body: `${CASH_OUT_TERMS} We'll recommend the timing, but the decision is yours.`,
  },
];

const TWO_USES = [
  {
    label: "Step-down sale",
    title: "For owners who plan to sell",
    body: "Especially buildings that need work, and listings that have gone stale. Take more cash than a traditional sale, on your schedule.",
  },
  {
    label: "Passive hold",
    title: "For owners who aren't ready to sell",
    body: "Stop being a landlord without selling. Your building moves into its LLC, structured to defer tax, and you stay a passive owner as long as you like.",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <PageHero
        eyebrow="How it works"
        title="Maximizing your cash through a step-down sale"
        lead="Step-down sales are common for large investors; we bring this tool to neighborhood multifamily real estate for the first time. You remain a passive owner, and can take cash out as it works for you."
        image="/images/nb-greystone-row.jpg"
        imageAlt="Greystone and brick buildings on a tree-lined street"
        stats={[
          { value: "Day one", label: "Take part of your cash" },
          { value: UPLIFT_RANGE, label: "More cash, estimated" },
          { value: TAX_CALLOUT.value, label: TAX_CALLOUT.title },
        ]}
      />

      {/* Four steps */}
      <Section tone="white" id="steps">
        <Container>
          <Eyebrow>Four steps</Eyebrow>
          <Heading className="mt-2">From your building today to cash on your schedule</Heading>
          <div className="mt-10">
            <FourSteps />
          </div>
        </Container>
      </Section>

      {/* Ownership */}
      <Section id="ownership">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow>Who owns what</Eyebrow>
              <Heading className="mt-2">You keep owning your building, through your own LLC</Heading>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                Your building moves into a new LLC that you own and we manage. You keep 100% ownership on day one.
                Your share goes down only as you cash out, and you exit completely once you&apos;ve cashed out in full.
              </p>
            </div>
            <OwnershipDiagram />
          </div>
        </Container>
      </Section>

      {/* The example */}
      <Section tone="warm" id="compare">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>Traditional sale vs. step-down sale</Eyebrow>
              <Heading className="mt-2">
                On a {EXAMPLE.valueToday} building, about {EXAMPLE.difference} more cash
              </Heading>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                The extra cash comes from two places. Spreading your cash-outs over several years can lower the tax rate
                on your gain, and our plan raises the building&apos;s value before you cash out.
              </p>
            </div>
            <CashComparison />
          </div>
        </Container>
      </Section>

      {/* Row by row */}
      <Section tone="white">
        <Container>
          <Eyebrow>Side by side</Eyebrow>
          <Heading className="mt-2">How the two compare</Heading>
          <div className="mt-8">
            <ComparisonTable />
          </div>
        </Container>
      </Section>

      {/* What we do */}
      <Section>
        <Container>
          <Eyebrow>What we do</Eyebrow>
          <Heading className="mt-2">We raise your building&apos;s value before you cash out</Heading>
          <div className="mt-8">
            <WhatWeDo />
          </div>
        </Container>
      </Section>

      {/* Economics */}
      <Section tone="white" id="economics">
        <Container>
          <Eyebrow>The partnership</Eyebrow>
          <Heading className="mt-2">How the economics work</Heading>
          <div className="mt-6 grid gap-x-12 gap-y-2 sm:grid-cols-2">
            {ECONOMICS.map((item) => (
              <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5">
                <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Two uses */}
      <Section>
        <Container>
          <Eyebrow>Two ways to use it</Eyebrow>
          <Heading className="mt-2">Sell over time, or simply step back</Heading>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            {TWO_USES.map((item) => (
              <div key={item.label} className="border-t-2 border-[#b8894f] pt-6">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#b8894f]">{item.label}</p>
                <h3 className="font-display mt-3 text-[1.3rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[0.93rem] text-[var(--mdh-ink)]">
            Questions about taxes, tenants or timing?{" "}
            <Link href="/owners#faq" className="font-medium text-[var(--mdh-title)] underline underline-offset-2">
              Read the owner FAQ
            </Link>
            .
          </p>
          <Disclaimer className="mt-10 max-w-5xl border-t border-[var(--mdh-line)] pt-6" />
        </Container>
      </Section>

      <ClosingCta
        title="See what a step-down sale could mean for your building."
        body="Send us an address. We'll come back with your building worksheet: your estimated cash in a traditional sale and in a step-down sale, at no cost and with no commitment."
      />
    </main>
  );
}
