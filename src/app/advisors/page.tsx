import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import { FourSteps } from "@/components/step-down";
import { TAX_CALLOUT, UPLIFT } from "@/lib/copy";

export const metadata: Metadata = {
  title: "For CPAs and Advisors: A Tax-Efficient Exit for Clients with Large Gains",
  description:
    "A step-down sale lets clients sell a building over several years, so gains can be timed around their tax bracket and passive losses.",
  alternates: { canonical: "/advisors" },
};

const PROBLEMS = [
  {
    title: "The tax problem",
    body: "Multifamily owners with large gains carry built-up appreciation and depreciation. A traditional sale triggers capital gains and depreciation recapture together.",
  },
  {
    title: "The management burden",
    body: "Owning a building often means being its manager. For clients nearing retirement or planning their estate, that is the part they want to hand off.",
  },
  {
    title: "One tax year",
    body: "A traditional sale recognizes the whole gain at once, often on top of the client's other income.",
  },
];

const TAX_MECHANICS = [
  {
    title: "Tax and structure",
    body: "The building moves into a new LLC through a Section 721 contribution, which is structured to defer tax. Spreading cash-outs from year 3 onwards lets you time your client's gains around their tax bracket and any other passive income or losses.",
  },
  {
    title: "Your client's equity",
    body: "The building's starting value is agreed up front and stays theirs. Renovations are financed inside the LLC with no cash from your client. MDH earns a 1.5% annual fee on net asset value, transaction fees as part of closing costs, and half of any value we create above the starting value. All terms are clearly shared before signing.",
  },
  {
    title: "Your client's role & timing",
    body: "Your client stays fully passive on day-to-day operational work. They can take part of their cash on day one, typically 20-30% and up to about 45%, depending on the building. From year 3, they can cash out part of their stake once a year (subject to available cash). They can always choose to exit in full, and they decide when the building is sold.",
  },
];

// From the broker deck's backup slide.
TAX_MECHANICS.push({
  title: "Why spreading lowers the rate",
  body: "Tax rates climb with each year's income: 0% on the first ~$99K of income, then 15%, 18.8% and 23.8%, and past depreciation is taxed at up to 25%. A traditional sale stacks the gain in one year, so much of it lands in the top brackets. Spreading resets the brackets each year, and losses can offset each year's gain.",
});

const FOR_CLIENTS = [
  {
    title: "More cash after tax",
    body: `${UPLIFT} more than a traditional sale, depending on the building. Spreading the sale over several years, and around other losses, has the potential to cut your client's effective tax rate by up to 50%.`,
  },
  {
    title: "Gains timed to their tax picture",
    body: "You and your client choose the year of each cash-out, around their bracket and any passive losses from other rentals.",
  },
  {
    title: "An estate option",
    body: "Some owners keep the LLC and pass the building to heirs, generally with a stepped-up basis, so the deferred tax may never be due.",
  },
];

const WHO_WE_WORK_WITH = [
  {
    title: "CPAs & tax advisors",
    body: "You understand the embedded-gain problem better than anyone. A step-down sale gives you control over when your client recognizes it. We coordinate with you throughout.",
  },
  {
    title: "Wealth managers & RIAs",
    body: "Clients often hold an outsized share of their net worth in one building. A step-down sale lets them convert that position to cash over several years.",
  },
  {
    title: "Estate planning attorneys",
    body: "For clients thinking about succession, a step-down sale puts the building under professional management and keeps a stepped-up basis on the table.",
  },
  {
    title: "Financial planners",
    body: "For clients with meaningful real estate equity who want to step back from it, a step-down sale gives them a tax-efficient way out on their schedule.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Spot a client with a large gain",
    body: "Clients who own multifamily buildings with meaningful embedded gains, and are exploring their options.",
  },
  {
    step: "02",
    title: "Make the introduction",
    body: "We walk you and your client through the building worksheet and the operating agreement terms.",
  },
  {
    step: "03",
    title: "We coordinate with you throughout",
    body: "You plan the timing of each cash-out with your client. We handle the transaction, and your client relationship stays yours.",
  },
];

function CardGrid({ items, cols }: { items: { title: string; body: string }[]; cols: string }) {
  return (
    <div className={`mt-6 grid gap-x-12 gap-y-2 ${cols}`}>
      {items.map((item) => (
        <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5">
          <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function AdvisorsPage() {
  return (
    <main>
      <PageHero
        eyebrow="For CPAs and advisors"
        title="A tax-efficient exit for clients with large gains."
        image="/images/nb-courtyard.jpg"
        imageAlt="Brick courtyard apartment building with a garden walkway"
        stats={[
          { value: "Year 3+", label: "Partial cash-outs, and a full exit any time" },
          { value: TAX_CALLOUT.value, label: TAX_CALLOUT.title },
          { value: "30,000+", label: "Units owned and operated" },
        ]}
      />

      {/* Pitch */}
      <Section tone="white">
        <Container>
          <p className="font-display max-w-3xl text-[1.3rem] font-normal leading-[1.3] tracking-[-0.01em] text-[var(--mdh-title)] md:text-[1.6rem]">
            Many of your clients own a building with a large embedded gain. A step-down sale lets them take
            part of their cash on day one, typically 20-30% and up to about 45%, depending on the building. They take the rest over several years, so gains can land in years that fit their
            bracket and passive losses.
          </p>
        </Container>
      </Section>

      {/* Problem */}
      <Section>
        <Container>
          <Eyebrow>The problem</Eyebrow>
          <Heading className="mt-2">A traditional sale puts the whole gain into one tax year</Heading>
          <CardGrid items={PROBLEMS} cols="md:grid-cols-3" />
        </Container>
      </Section>

      {/* Tax mechanics */}
      <Section id="tax" tone="white">
        <Container>
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:items-start">
            <div>
              <Eyebrow>For your review</Eyebrow>
              <Heading className="mt-2">How the tax mechanics work</Heading>
              <div className="mt-2 space-y-1">
                {TAX_MECHANICS.map((item) => (
                  <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5 first:border-t-0">
                    <p className="text-[0.78rem] font-medium uppercase tracking-[0.15em] text-[var(--mdh-subtle)]">{item.title}</p>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[320px] overflow-hidden lg:h-full lg:min-h-[420px]">
              <Image
                src="/images/nb-greystone-row.jpg"
                alt="Greystone and brick buildings on a tree-lined street"
                fill
                quality={90}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[center_45%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Four steps */}
      <Section>
        <Container>
          <Eyebrow>Your client&apos;s view</Eyebrow>
          <Heading className="mt-2">How a step-down sale works</Heading>
          <div className="mt-10">
            <FourSteps />
          </div>
        </Container>
      </Section>

      {/* For your clients */}
      <Section tone="white">
        <Container>
          <Eyebrow>For your clients</Eyebrow>
          <Heading className="mt-2">More cash, with the gain timed to their tax picture</Heading>
          <CardGrid items={FOR_CLIENTS} cols="md:grid-cols-3" />
        </Container>
      </Section>

      {/* Who we work with */}
      <Section id="who-we-work-with">
        <Container>
          <Eyebrow>Who we work with</Eyebrow>
          <Heading className="mt-2">Built for the advisors who know their clients best</Heading>
          <CardGrid items={WHO_WE_WORK_WITH} cols="sm:grid-cols-2" />
        </Container>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>Working together</Eyebrow>
              <Heading className="mt-2">Three steps to a referral</Heading>
              <div className="mt-5 space-y-3">
                {HOW_IT_WORKS.map((item) => (
                  <div key={item.step} className="flex gap-4 border-t border-[var(--mdh-line)] pt-5">
                    <p className="shrink-0 text-[1.3rem] font-medium leading-none tracking-[-0.02em] text-[var(--mdh-line)]">{item.step}</p>
                    <div>
                      <p className="font-medium text-[var(--mdh-title)]">{item.title}</p>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[280px] overflow-hidden lg:h-full lg:min-h-[320px]">
              <Image
                src="/images/nb-autumn-corner.jpg"
                alt="Brick apartment building on a tree-lined corner in autumn"
                fill
                quality={90}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_45%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCta
        title="Have a client who might benefit?"
        body="We'll walk through the tax mechanics with you and send our overview for CPAs."
        cta={{ href: "/contact", label: "Start a conversation" }}
      />
    </main>
  );
}
