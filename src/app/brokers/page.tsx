import type { Metadata } from "next";
import Image from "next/image";
import { ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import { FaqAccordion, type FaqGroup } from "@/components/faq";
import { CashComparison, Doors } from "@/components/step-down";
import { EXAMPLE, SELLER_FAQ, TAX_CALLOUT, UPLIFT } from "@/lib/copy";

/*
 * Follows the broker deck (MDH Broker Introduction - December 2026 v5): the pitch is helping clients
 * take home more cash and getting more deals done; the later listing is mentioned as an also.
 */

export const metadata: Metadata = {
  title: "For Brokers: Help Your Clients Take Home More Cash",
  description:
    "Use a step-down sale to help your clients transact for more in today's market. Your full commission is paid in cash on day one, on the same terms as a traditional deal.",
  alternates: { canonical: "/brokers" },
};

const SELLERS_MAY = [
  { title: "Dread the tax bill that comes with a sale", body: "Even a strong offer still means 25-30% of profits lost to taxes." },
  { title: "Know the building needs work", body: "But may not want to take on a renovation." },
  { title: "Be tired of ongoing management", body: "Rent collection and repairs, plus a loan that will need to be refinanced." },
];

const BUYERS = [
  { title: "Have begun to pull back", body: "Higher-for-longer rates make the math more complicated for many buyers." },
  { title: "Are more nervous about value-add", body: "Buildings that need work are more likely to stall, lose a buyer, or trade below asking." },
];

const CALLOUTS = [
  { title: TAX_CALLOUT.title, body: "As much as 50% reduced" },
  { title: "Full commission", body: "Same as a traditional deal" },
  { title: "Cash on day one", body: "The rest on their schedule" },
  { title: "No market wait", body: "We transact quickly" },
  { title: "Fully passive", body: "Our team runs everything" },
];

const CLIENT_STEPS = [
  {
    step: "01",
    title: "Partner with Middle Door Homes",
    body: "Your client moves the building into a new LLC, letting them become a passive investor in their building.",
  },
  {
    step: "02",
    title: "Take cash on day one",
    body: "They take part of their cash on day one, typically 20-30% and up to about 45%, depending on the building. The amount is adjusted to their individual situation.",
  },
  {
    step: "03",
    title: "We renovate & manage",
    body: "Our professional asset management team executes a customized plan to improve the building's value.",
  },
  {
    step: "04",
    title: "Exit when it works",
    body: "From year 3, they cash out in parts, which often lowers their tax burden, or hold as long as they choose. Partial cash-outs are subject to available cash, and they can always choose to exit in full.",
  },
];

const WHO_TO_BRING = [
  { title: "A large gain", body: "Meaningful equity, and a significant tax bill if they sell" },
  { title: "A stalled listing", body: "On the market without the right offer" },
  { title: "Value left to capture", body: "Rents below market, or work they'd rather not take on" },
  { title: "Management fatigue", body: "Ready to stop managing it" },
  { title: "Modest debt", body: "Generally under 50% of the building's value" },
  { title: "A refi coming due", body: "A loan maturing, and considering a sale instead" },
];

const COMMISSION_STEPS = [
  {
    step: "01",
    title: "Identify the owner",
    body: "Any client who fits our parameters: a large gain, value left to capture and modest debt.",
  },
  {
    step: "02",
    title: "Share property details",
    body: "Send us the address and rent rolls for an estimate. We'll work directly with you through the process.",
  },
  {
    step: "03",
    title: "Get paid on day one",
    body: "Your full commission, in cash, when the building moves into the partnership LLC.",
  },
];

const BROKER_FAQ: FaqGroup[] = [
  {
    group: "Working with us",
    items: [
      {
        q: "How am I paid?",
        a: "Your full commission, in cash, on day one, when the building moves into the partnership LLC. It is paid under your listing agreement with the seller, on the same terms as a conventional sale. And when the building is eventually sold, you keep the right to list it.",
      },
      {
        q: "Who should I bring you?",
        a: "Owners with a large gain (meaningful equity, and a significant tax bill if they sell), value left to capture (rents below market, or work they’d rather not take on) and modest debt (generally under 50% of the building’s value). Stalled listings, management fatigue and a refi coming due are all good reasons to call.",
      },
      {
        q: "What do I send you?",
        a: "The address and rent rolls. We’ll come back with an estimate and a no-commitment proposal, and work directly with you through the process.",
      },
      {
        q: "Who do I represent?",
        a: "Your seller. A broker introducing a client represents the seller and not Middle Door Homes.",
      },
    ],
  },
];

const brokerFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...BROKER_FAQ, ...SELLER_FAQ].flatMap((g) =>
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

function Steps({ items }: { items: { step: string; title: string; body: string }[] }) {
  return (
    <div className="mt-5 space-y-3">
      {items.map((item) => (
        <div key={item.step} className="flex gap-4 border-t border-[var(--mdh-line)] pt-5">
          <p className="shrink-0 text-[1.3rem] font-medium leading-none tracking-[-0.02em] text-[var(--mdh-line)]">{item.step}</p>
          <div>
            <p className="font-medium text-[var(--mdh-title)]">{item.title}</p>
            <p className="mt-1 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
          </div>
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
        title="Help your clients take home more cash."
        lead="Using a step-down sale to help your clients transact for more in today's market."
        image="/images/nb-sixflat-front.jpg"
        imageAlt="Brick six-flat apartment building with a front garden"
        stats={[
          { value: "Full commission", label: "Same as a traditional deal, and a second when it sells" },
          { value: "Day one", label: "Paid in cash" },
          { value: UPLIFT, label: "More cash for your client" },
        ]}
      />

      {/* Today's market */}
      <Section tone="white" id="market">
        <Container>
          <Eyebrow>Today&apos;s market</Eyebrow>
          <Heading className="mt-2">You know clients who are exploring their options</Heading>
          <div className="mt-6 grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.15em] text-[var(--mdh-subtle)]">Sellers may…</p>
              <List items={SELLERS_MAY} />
            </div>
            <div>
              <p className="text-[0.78rem] font-medium uppercase tracking-[0.15em] text-[var(--mdh-subtle)]">While buyers…</p>
              <List items={BUYERS} />
            </div>
          </div>
        </Container>
      </Section>

      {/* The step-down sale */}
      <Section id="step-down">
        <Container>
          <Eyebrow>The step-down sale</Eyebrow>
          <Heading className="mt-2">Help your client transact, and walk away with more cash</Heading>
          <div className="mt-4 max-w-[72ch] space-y-3 text-[0.95rem] leading-relaxed text-[var(--mdh-ink)]">
            <p>
              Your client could take home more cash when they sell, and step out of landlord work today. Selling gives
              your client cash in their pocket, but only after a tax hit, and without capturing the upside the building
              still has. Plus, finding the right buyer can take time in today&apos;s rate environment.
            </p>
            <p>
              Let us help them walk away with more. Middle Door Homes structures your client&apos;s sale to help them keep
              more of what they&apos;ve built, using a tax-efficient step-down strategy, plus building improvements that
              they benefit from.
            </p>
          </div>
          <div className="mt-10">
            <Doors audience="client" />
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {CALLOUTS.map((c) => (
              <div key={c.title} className="border-t border-[var(--mdh-line)] pt-4">
                <p className="font-display text-[1.15rem] leading-snug text-[var(--mdh-title)]">{c.title}</p>
                <p className="mt-1 text-[0.88rem] text-[var(--mdh-ink)]">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>How it works</Eyebrow>
              <Heading className="mt-2">Maximizing your client&apos;s cash through a step-down sale</Heading>
              <Steps items={CLIENT_STEPS} />
              <p className="mt-6 text-[0.88rem] leading-relaxed text-[var(--mdh-subtle)]">
                Step-down sales are commonly used by large investors. We bring this tool to neighborhood multifamily
                owners for the first time.
              </p>
            </div>
            <div className="relative h-[280px] overflow-hidden lg:h-full lg:min-h-[360px]">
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

      {/* Example */}
      <Section tone="warm" id="example">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>An example property</Eyebrow>
              <Heading className="mt-2">Live example: a 4-flat in Evanston, valued at {EXAMPLE.valueToday}</Heading>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">{EXAMPLE.headline}</p>
            </div>
            <CashComparison />
          </div>
        </Container>
      </Section>

      {/* Who to bring us */}
      <Section tone="white" id="who">
        <Container>
          <Eyebrow>Qualifying clients</Eyebrow>
          <Heading className="mt-2">Who to bring us</Heading>
          <div className="mt-6 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {WHO_TO_BRING.map((item) => (
              <div key={item.title} className="border-t border-[var(--mdh-line)] pt-5">
                <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
                <p className="mt-1.5 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Working together */}
      <Section id="commission">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-14">
            <div>
              <Eyebrow>Working together</Eyebrow>
              <Heading className="mt-2">Three steps to a commission</Heading>
              <Steps items={COMMISSION_STEPS} />
              <p className="mt-6 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">
                And when the building is eventually sold, you keep the right to list it.
              </p>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-[var(--mdh-subtle)]">
                Your contact: Bob Sievewright ·{" "}
                <a href="tel:7084126898" className="underline underline-offset-2 hover:text-[var(--mdh-ink)]">
                  (708) 412-6898
                </a>{" "}
                ·{" "}
                <a href="mailto:acquisitions@middledoorhomes.com" className="underline underline-offset-2 hover:text-[var(--mdh-ink)]">
                  Acquisitions@MiddleDoorHomes.com
                </a>
              </p>
            </div>
            <div className="relative h-[280px] overflow-hidden lg:h-full lg:min-h-[320px]">
              <Image
                src="/images/nb-garden-apartments.jpg"
                alt="Two-story brick garden apartment building under mature oak trees"
                fill
                quality={90}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_50%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="white">
        <Container>
          <Eyebrow>Common questions</Eyebrow>
          <Heading className="mt-2">Frequently asked questions</Heading>
          <div className="mt-6 border-t border-[var(--mdh-line)] pt-6">
            <FaqAccordion groups={BROKER_FAQ} />
          </div>
          <Heading className="mt-14">Questions your clients will ask</Heading>
          <div className="mt-6 border-t border-[var(--mdh-line)] pt-6">
            <FaqAccordion groups={SELLER_FAQ} />
          </div>
        </Container>
      </Section>

      <ClosingCta title="Have a client in mind?" body="Send us an address for a no-commitment proposal." />
    </main>
  );
}
