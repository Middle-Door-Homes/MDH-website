import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import { FaqAccordion, type FaqGroup } from "@/components/faq";
import { CashComparison, Disclaimer } from "@/components/step-down";
import { SELLER_FAQ, TAX_CALLOUT, UPLIFT_RANGE } from "@/lib/copy";

export const metadata: Metadata = {
  title: "For Brokers: Get Paid Twice on the Same Building",
  description:
    "Your commission is paid on day one under your listing agreement, and you keep the right to list the building when it sells. Middle Door Homes helps your seller take home more cash.",
  alternates: { canonical: "/brokers" },
};

const FOR_YOU = [
  {
    title: "Your commission on day one",
    body: "Paid under your listing agreement when the building moves into the LLC.",
  },
  {
    title: "A second listing",
    body: "The right to list the building when it's eventually sold, so you're paid again on the same building.",
  },
  {
    title: "A way to move stale listings",
    body: "Buildings that need work and haven't found a buyer at the price your seller wants.",
  },
  {
    title: "Relationship flywheel",
    body: "Satisfied owners refer others; each conversation can unlock several more.",
  },
];

const FOR_CLIENTS = [
  {
    title: "More cash",
    body: `An estimated ${UPLIFT_RANGE} more than a traditional sale, depending on the building.`,
  },
  {
    title: "Tax spread over time",
    body: "Cash is taxed in the year it's received, so your seller's CPA can time each cash-out.",
  },
  {
    title: "Out of landlord work on day one",
    body: "We take over tenants, repairs and leasing, and improve the building before it sells.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Spot the building",
    body: "A long-held, lower-debt building that needs work, or a listing that has gone stale.",
  },
  {
    step: "02",
    title: "Send us the address",
    body: "We come back with a building worksheet comparing your seller's cash in a traditional sale and a step-down sale.",
  },
  {
    step: "03",
    title: "Get paid on day one",
    body: "Your commission under your listing agreement, plus the right to list the building when it's sold.",
  },
];

const BROKER_FAQ: FaqGroup[] = [
  {
    group: "Working with us",
    items: [
      {
        q: "How am I paid?",
        a: "Your full commission, in cash, on day one, when the building moves into the partnership LLC. It is paid under your listing agreement with the seller, on the same terms as a conventional sale, and you keep the right to list the building when it sells.",
      },
      {
        q: "Who should I bring you?",
        a: "Owners with a large gain (meaningful equity, and a significant tax bill if they sell), value left to capture (rents below market, or work they\u2019d rather not take on) and modest debt (generally under 50% of the building\u2019s value). Stalled listings, management fatigue and a refi coming due are all good reasons to call.",
      },
      {
        q: "What do I send you?",
        a: "The address and rent rolls. We\u2019ll come back with an estimate and a no-commitment proposal, and work directly with you through the process.",
      },
      {
        q: "Who do I represent?",
        a: "Your seller. A broker introducing a client represents the seller and not Middle Door Homes.",
      },
    ],
  },
  // What sellers want to know: the same answers as the owner FAQ.
  ...SELLER_FAQ,
];

const brokerFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BROKER_FAQ.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a as string },
    }))
  ),
};

function List({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="mt-5 space-y-4 border-t border-[var(--mdh-line)] pt-5">
      {items.map((item) => (
        <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5 first:border-t-0 first:pt-0">
          <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
          <p className="mt-1.5 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function BrokersPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brokerFaqSchema) }} />
      <PageHero
        eyebrow="For brokers"
        title="Get paid twice on the same building."
        lead="Your commission on day one, and the listing when the building sells. Your seller takes home more cash."
        image="/images/nb-sixflat-front.jpg"
        imageAlt="Brick six-flat apartment building with a front garden"
        stats={[
          { value: "Day one", label: "Your commission" },
          { value: "Listing", label: "When the building sells" },
          { value: TAX_CALLOUT.value, label: `${TAX_CALLOUT.title} for your seller` },
        ]}
      />

      {/* Pitch */}
      <Section tone="white">
        <Container>
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_360px] lg:items-center">
            <p className="font-display max-w-3xl text-[1.3rem] font-normal leading-[1.3] tracking-[-0.01em] text-[var(--mdh-title)] md:text-[1.6rem]">
              A step-down sale is a real estate transaction built for sellers. Your seller moves the building into an
              LLC, takes part of their cash on day one, and cashes out the rest on their schedule. You&apos;re paid your
              commission on day one, and you list the building when it&apos;s sold.
            </p>
            <div className="relative h-[240px] overflow-hidden lg:h-[200px]">
              <Image
                src="/images/nb-garden-apartments.jpg"
                alt="Two-story brick garden apartment building under mature oak trees"
                fill
                quality={90}
                sizes="(min-width: 1024px) 360px, 100vw"
                className="object-cover object-[center_50%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* For you + for your seller */}
      <Section id="commission">
        <Container>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div>
              <Eyebrow>For you</Eyebrow>
              <Heading className="mt-2">Two commissions on one building</Heading>
              <List items={FOR_YOU} />
            </div>
            <div>
              <Eyebrow>For your seller</Eyebrow>
              <Heading className="mt-2">More cash than a traditional sale</Heading>
              <List items={FOR_CLIENTS} />
            </div>
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <Heading className="mt-2">Three steps to a commission</Heading>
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
                src="/images/nb-greystone.jpg"
                alt="Greystone multifamily building with a lit entrance"
                fill
                quality={90}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_45%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Listings that need work */}
      <Section tone="warm">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>For listings that need work</Eyebrow>
              <Heading className="mt-2">Buyers price a building as it runs today</Heading>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                In a step-down sale, your seller keeps the starting value agreed up front, takes cash along the way, and
                shares in the value our plan adds.
              </p>
            </div>
            <CashComparison />
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <Container>
          <Eyebrow>Common questions</Eyebrow>
          <Heading className="mt-2">Frequently asked questions</Heading>
          <div className="mt-6 border-t border-[var(--mdh-line)] pt-6">
            <FaqAccordion groups={BROKER_FAQ} />
          </div>
          <Disclaimer className="mt-8 max-w-5xl" />
        </Container>
      </Section>

      <ClosingCta
        title="Have a building in mind?"
        body="Send us the address and the rent roll. We'll come back with a worksheet you can share with your seller."
      />
    </main>
  );
}
