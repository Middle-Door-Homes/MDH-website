import type { Metadata } from "next";
import Image from "next/image";
import { LogoRow } from "@/components/logo-row";
import { ClosingCta, Container, Eyebrow, Heading, PageHero, Section } from "@/components/ui";
import { WhatWeDo } from "@/components/step-down";
import { ONE_LINER } from "@/lib/copy";

export const metadata: Metadata = {
  title: "About Middle Door Homes",
  description:
    "Middle Door Homes helps long-term property owners maximize their cash when they sell their building. Meet the team of investors and operators behind it.",
  alternates: { canonical: "/about" },
};

const TEAM = [
  {
    name: "Jack Elzinga",
    title: "Managing Partner",
    photo: "/images/jack-elzinga-v4.jpg",
    bio: "Jack built Middle Door after a decade inside institutional real estate platforms and other leading companies. He helped lead the integration of the 30,000+ home Home Partners of America portfolio through the Blackstone/Tricon merger and drove $120M+ in annual net operating income growth. That work shaped a clear view: the institutional playbook for residential operations had never been packaged in a structure that worked for individual multifamily owners. Harvard BA in Economics, Stanford MBA.",
  },
  {
    name: "Jose Torres",
    title: "Partner & CEO",
    photo: "/images/jose-torres-v4.jpg",
    bio: "Jose has operated inside two of the most significant scattered-site residential portfolios built in the last decade. He was head of asset management at Home Partners of America through the Blackstone acquisition and Tricon merger, overseeing 30,000+ homes, and served as chief of staff within Invitation Homes' finance organization through its IPO. He knows what well-run residential platforms look like from the inside, both operationally and financially. Prior experience at CBRE and RealFoundations.",
  },
  {
    name: "Mike Rozovics",
    title: "Partner & EVP Operations",
    photo: "/images/mike-rozovics-v4.jpg",
    bio: "Mike started his career working residential construction on the south side of Chicago. He went on to run asset management and capital programs for a $10B+ residential portfolio at Home Partners of America, directing renovation, construction, and income growth across dispersed portfolios at scale. That range, from individual units to portfolio-wide systems, is the operational core of what Middle Door brings to every building we manage.",
  },
  {
    name: "Bob Sievewright",
    title: "Principal, Acquisitions",
    photo: "/images/bob-sievewright-v4.jpg",
    bio: "Bob spent nearly fifteen years advising high-net-worth clients on their investments: as a financial advisor at Smith Barney, Vice President of Private Client Services at Bear Stearns, and Senior Vice President of Investments at Morgan Stanley. He went on to found Wright Advisory Group, a sales and business development consultancy. At Middle Door he leads owner, broker, and advisor relationships, bringing long-term owners a way to sell that puts more cash in their pocket.",
  },
];


const PRINCIPLES = [
  {
    title: "We start with a conversation",
    body: "Not every owner is a good fit, and we will tell you that clearly. We want to understand your building, your financial situation, and your goals before recommending anything.",
  },
  {
    title: "You set the pace",
    body: "You decide when to take cash and when the building is sold. We'll recommend the timing, but the decision is yours.",
  },
  {
    title: "Your returns should improve",
    body: "Experienced, full-time management finds income most individual owners leave on the table: lower operating costs, rents set to the market, and capital spent where it pays back.",
  },
  {
    title: "We earn when you do",
    body: "Our share comes only from value we create above your starting value. We never take your existing equity.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About"
        title={ONE_LINER}
        lead="A traditional sale taxes decades of gain in one year and leaves the upside to the next owner. We built Middle Door Homes to bring the step-down sale, common among large investors, to neighborhood multifamily real estate for the first time."
        image="/images/nb-garden-apartments.jpg"
        imageAlt="Two-story brick garden apartment building under mature oak trees"
      />

      {/* What we do */}
      <Section tone="white">
        <Container>
          <Eyebrow>What we do</Eyebrow>
          <Heading className="mt-3">We raise your building&apos;s value, then help you cash out</Heading>
          <div className="mt-6">
            <WhatWeDo />
          </div>
        </Container>
      </Section>

      {/* Why Middle Door */}
      <Section>
        <Container>
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Why Middle Door</Eyebrow>
              <Heading className="mt-3">Experience managing at scale</Heading>
              <p className="mt-4 text-[0.95rem] font-medium leading-[1.4] text-[var(--mdh-title)]">
                We know what it takes to run residential real estate well, because we have done it
                at scale.
              </p>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                Our team has operated 30,000+ homes at institutional scale, across some of the largest
                residential platforms in the country. We bring that same operating playbook to every
                multifamily building we manage.
              </p>
            </div>
            <div className="relative h-[300px] overflow-hidden lg:h-full lg:min-h-[340px]">
              <Image
                src="/images/nb-greystone-row.jpg"
                alt="Greystone and brick buildings on a tree-lined street"
                fill
                quality={90}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[center_50%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* How we work */}
      <Section tone="white">
        <Container>
          <div className="">
            <Eyebrow>How we work</Eyebrow>
            <Heading className="mt-3">What to expect from us</Heading>
            <div className="mt-5 grid gap-x-12 gap-y-2 md:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div key={item.title}>
                  <h3 className="text-[0.96rem] font-medium text-[var(--mdh-title)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[62ch] text-[0.93rem] leading-relaxed text-[var(--mdh-ink)]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section>
        <Container>
          <div className="">
            <Eyebrow>Our team</Eyebrow>
            <Heading className="mt-3">Investors &amp; operators who have done this at scale</Heading>
            <div className="mt-5 border-t border-[var(--mdh-line)] pt-5">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-[var(--mdh-subtle)]">
                Team experience from
              </p>
              <div className="mt-4">
                <LogoRow align="start" />
              </div>
            </div>
            <div className="mt-6 grid gap-x-12 gap-y-2 md:grid-cols-2">
              {TEAM.map((member) => (
                <div key={member.name} className="border-t border-[var(--mdh-line)] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--mdh-line)]">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        quality={90}
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-medium leading-tight text-[var(--mdh-title)]">{member.name}</p>
                      <p className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-[0.13em] text-[var(--mdh-subtle)]">{member.title}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.88rem] leading-relaxed text-[var(--mdh-ink)]">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <ClosingCta
        title="See what a step-down sale could mean for your building."
        body="Four steps, a side-by-side example, and how the partnership works."
        cta={{ href: "/how-it-works", label: "How it works" }}
      />
    </main>
  );
}
