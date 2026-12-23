import type { Metadata } from "next";
import Image from "next/image";
import { Button, ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import { FaqAccordion, type FaqGroup } from "@/components/faq";
import { CashComparison, ForYourCpa, FourSteps } from "@/components/step-down";
import { CREDIBILITY, EXIT_TIMING, OWNERS_WITH, PROBLEM, SELLER_FAQ, TAX_CLAIM, UPLIFT } from "@/lib/copy";

export const metadata: Metadata = {
  title: "The Step-Down Sale for Property Owners",
  description:
    "Take home more cash when you sell your building. Take part of your cash on day one, step out of landlord work today, and cash out the rest on your schedule.",
  alternates: { canonical: "/owners" },
};

const PROBLEMS = [
  {
    title: "The tax hit",
    body: "A traditional sale taxes your whole gain and past depreciation in a single year, often on top of your other income.",
  },
  {
    title: "Upside left behind",
    body: "Buyers price your building as it runs today. The rents that could be higher and the units that could be updated go to the next owner.",
  },
  {
    title: "A long wait",
    body: "A traditional sale can mean months in a hit-or-miss market, with tenants and repairs still on your plate the whole time.",
  },
];

const SITUATIONS = [
  {
    title: "Weighing a sale",
    body: "You're exploring your options, and want to keep more of what you've built.",
    number: `${UPLIFT} more cash than a traditional sale, depending on the building.`,
  },
  {
    title: "Listed, but not selling",
    body: "Your listing has sat, or the offers price in all the work the building needs.",
    number: "Start your exit now, at a value agreed up front, with part of your cash on day one.",
  },
  {
    title: "Planning a 1031",
    body: "A 1031 keeps your tax deferred, but only by putting you into another building to find, finance and manage.",
    number: "A step-down sale gets you out of landlord work and into cash on your schedule.",
  },
  {
    title: "A building with upside left",
    body: "You know what the building could earn with the right work. A buyer won't pay you for it.",
    number: "We do the work, and you keep your starting value plus a share of the value we add.",
  },
];

const WHAT_YOU_GET = [
  {
    title: "More cash",
    body: `${UPLIFT} more than a traditional sale, depending on the building. Spreading your sale ${TAX_CLAIM}, and you benefit from the value we add.`,
  },
  {
    title: "Tax spread over time",
    body: "The move into your LLC is structured to defer tax. You pay tax as you take cash, so your CPA can time each cash-out around your bracket and other passive income or losses.",
  },
  {
    title: "Passive from day one",
    body: "Tenants, repairs, leasing and financing become our job. No new cash from you, and no day-to-day work.",
  },
  {
    title: "You stay in control",
    body: "You decide when the building is sold, and you can always choose to exit in full.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "We look at your building",
    body: "Send us the address and tell us about your goals. We look at the building at no cost and with no obligation.",
  },
  {
    step: "02",
    title: "You get your numbers",
    body: "A building worksheet comparing your estimated cash in a traditional sale and a step-down sale, plus a one-page partnership proposal with the starting value and your day-one cash.",
  },
  {
    step: "03",
    title: "Your CPA and attorney review it",
    body: "You see the full documents before you sign. Your advisors review everything, and we answer their questions directly.",
  },
  {
    step: "04",
    title: "Day one",
    body: "Your building moves into its LLC, you take your day-one cash, and we take over tenants, repairs and leasing.",
  },
];

const AFTER_DAY_ONE = [
  {
    title: "Cash flow on your stake",
    body: "After loan payments and our annual fee, cash flow is paid on the stake each of us holds. Your stake goes down as you cash out.",
  },
  {
    title: "A quarterly statement",
    body: "What your stake is worth, and what we've done to the building: renovations, leasing and occupancy.",
  },
  {
    title: "An annual K-1",
    body: "The yearly tax form a partnership sends its owners, for your CPA.",
  },
  {
    title: "Nothing to manage",
    body: "Leasing, maintenance, repairs and financing are ours. You stay a passive owner until you've cashed out in full.",
  },
];

const OWNER_FAQ: FaqGroup[] = SELLER_FAQ;

const ownerFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: OWNER_FAQ.flatMap((g) =>
    g.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a as string },
    }))
  ),
};

function CardGrid({ items, cols = "sm:grid-cols-2" }: { items: { title: string; body: string }[]; cols?: string }) {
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

export default function OwnersPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerFaqSchema) }} />
      <PageHero
        eyebrow="For property owners"
        title="Take home more cash when you sell, and step out of landlord work today."
        lead="A step-down sale lets you take part of your cash on day one, typically 20-30% and up to about 45%, depending on the building. You take the rest on your schedule, while we improve the building."
        image="/images/nb-brick-threeflats.jpg"
        imageAlt="Brick three-flats on a tree-lined street"
        stats={[
          { value: "Day one", label: "Take part of your cash" },
          { value: "Year 3", label: "Cash out on your schedule" },
          { value: "30,000+", label: "Units owned and operated" },
        ]}
      />

      {/* Pitch */}
      <Section tone="white">
        <Container>
          <p className="font-display max-w-4xl text-[1.15rem] leading-[1.45] text-[var(--mdh-title)] md:text-[1.4rem]">
            {PROBLEM}
          </p>
          <CardGrid items={PROBLEMS} cols="md:grid-cols-3" />
        </Container>
      </Section>

      {/* Situations */}
      <Section>
        <Container>
          <Eyebrow>Where owners start</Eyebrow>
          <Heading className="mt-2">Which sounds like you?</Heading>
          <div className="mt-6 grid gap-x-12 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
            {SITUATIONS.map((item) => (
              <div key={item.title} className="flex flex-col border-t border-[var(--mdh-line)] pt-5">
                <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">{item.title}</h3>
                <p className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
                <p className="mt-4 border-t border-[var(--mdh-line)] pt-3 text-[0.88rem] font-medium leading-snug text-[var(--mdh-title)]">
                  {item.number}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section id="how-it-works" tone="white">
        <Container>
          <Eyebrow>How it works</Eyebrow>
          <Heading className="mt-2">How a step-down sale works</Heading>
          <div className="mt-10">
            <FourSteps />
          </div>
          <div className="mt-10">
            <Button href="/how-it-works">The full walkthrough</Button>
          </div>
        </Container>
      </Section>

      {/* Example */}
      <Section tone="warm" id="example">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
            <div>
              <Eyebrow>The numbers, illustrated</Eyebrow>
              <Heading className="mt-2">A traditional sale vs. a step-down sale</Heading>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                Send us your address, and we&apos;ll send a worksheet with these numbers for your own building.
              </p>
            </div>
            <CashComparison />
          </div>
        </Container>
      </Section>

      {/* What you get */}
      <Section tone="white">
        <Container>
          <Eyebrow>What you get</Eyebrow>
          <Heading className="mt-2">More cash, less tax at once, and no more landlord work</Heading>
          <CardGrid items={WHAT_YOU_GET} />
        </Container>
      </Section>

      {/* The plan */}
      <Section>
        <Container>
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <Eyebrow>How we add value</Eyebrow>
              <Heading className="mt-2">We write a plan for your building, and carry it out</Heading>
              <p className="mt-4 max-w-[64ch] text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                We&apos;ll tell you the best way to raise your building&apos;s value: a new bedroom, updated kitchens and
                baths, tighter expenses, or even new units. Our team handles the renovation and the operations, without
                new cash from you.
              </p>
              <div className="mt-6 grid gap-4 border-t border-[var(--mdh-line)] pt-5 sm:grid-cols-3">
                {CREDIBILITY.map((c) => (
                  <div key={c.label} className="flex items-center gap-5 sm:block">
                    <p className="font-display w-[8.5rem] shrink-0 text-[1.4rem] leading-none text-[var(--mdh-title)] lining-nums sm:w-auto">{c.value}</p>
                    <p className="text-[0.68rem] font-medium uppercase leading-snug tracking-[0.12em] text-[var(--mdh-subtle)] sm:mt-2">{c.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[260px] overflow-hidden lg:h-full lg:min-h-[300px]">
              <Image
                src="/images/nb-courtyard.jpg"
                alt="Brick courtyard apartment building with a garden walkway"
                fill
                quality={90}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_40%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Passive hold */}
      <Section tone="white" id="passive-hold">
        <Container>
          <div className="max-w-3xl border-l-2 border-[#b8894f] pl-6">
            <Eyebrow>Not ready to sell?</Eyebrow>
            <Heading className="mt-2">Step back without selling</Heading>
            <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
              The same structure works as a passive hold. Your building moves into its LLC, structured to defer tax, and
              we take over the day-to-day. You stay a passive owner as long as you like, and can start cashing out
              whenever it suits you.
            </p>
          </div>
        </Container>
      </Section>

      {/* Fit */}
      <Section id="fit">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start lg:gap-14">
            <div>
              <Eyebrow>Is it a fit?</Eyebrow>
              <Heading className="mt-2">Who a step-down sale works best for</Heading>
            </div>
            <div className="relative hidden h-[160px] overflow-hidden lg:block">
              <Image
                src="/images/nb-entrance.jpg"
                alt="Building entrance with stone steps and a wooden door"
                fill
                quality={90}
                sizes="320px"
                className="object-cover object-[center_55%]"
              />
            </div>
          </div>
          <div className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">Another option for owners</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">
                A step-down sale lets you take part of your cash on day one, typically 20-30% and up to about 45%, depending on the building. You take the rest on
                your schedule, while we improve the building.
              </p>
              <ul className="mt-3 space-y-2">
                {OWNERS_WITH.map((item) => (
                  <li key={item.title} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">
                    <span className="mt-0.5 shrink-0 text-[#b8894f]">✓</span>
                    <span>
                      <span className="font-medium text-[var(--mdh-title)]">{item.title}:</span> {item.body}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.85rem] leading-relaxed text-[var(--mdh-subtle)]">
                You&apos;ll also need to qualify as an accredited investor.
              </p>
            </div>
            <div>
              <h3 className="font-display text-[1.15rem] font-normal leading-snug text-[var(--mdh-title)]">Probably not a fit if:</h3>
              <ul className="mt-3 space-y-2">
                {[
                  "You need all of your cash at once",
                  "Your debt is well over half the building's value",
                  "You want to keep running the building yourself",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-[var(--mdh-ink)]">
                    <span className="mt-0.5 shrink-0 text-[var(--mdh-subtle)]">-</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">
                The best way to find out is a conversation. There&apos;s no cost, no obligation, and we&apos;ll give you
                an honest answer.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section id="process" tone="white">
        <Container>
          <Eyebrow>Process</Eyebrow>
          <Heading className="mt-2">Step by step</Heading>
          <div className="mt-6 grid gap-x-12 gap-y-2 md:grid-cols-2">
            {PROCESS.map((item) => (
              <div key={item.step} className="flex gap-4 border-t border-[var(--mdh-line)] pt-5">
                <p className="shrink-0 text-[1.3rem] font-medium leading-none tracking-[-0.02em] text-[var(--mdh-line)]">{item.step}</p>
                <div>
                  <p className="font-medium text-[var(--mdh-title)]">{item.title}</p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* After day one */}
      <Section>
        <Container>
          <Eyebrow>The owner experience</Eyebrow>
          <Heading className="mt-2">After day one</Heading>
          <p className="mt-3 max-w-[62ch] text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
            {EXIT_TIMING} Until then, here is what you can expect.
          </p>
          <CardGrid items={AFTER_DAY_ONE} />
        </Container>
      </Section>

      {/* For your CPA */}
      <Section id="cpa" tone="white">
        <Container>
          <Eyebrow>For your CPA</Eyebrow>
          <Heading className="mt-2">The structure, in your CPA&apos;s terms</Heading>
          <div className="mt-8">
            <ForYourCpa />
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <Container>
          <Eyebrow>Common questions</Eyebrow>
          <Heading className="mt-2">Frequently asked questions</Heading>
          <div className="mt-6 border-t border-[var(--mdh-line)] pt-6">
            <FaqAccordion groups={OWNER_FAQ} />
          </div>
        </Container>
      </Section>

      <ClosingCta
        title="You've built something real. Take home more of it."
        body="No obligation. We start with a conversation about your building and your goals, and give you an honest answer on whether a step-down sale is the right fit."
      />
    </main>
  );
}
