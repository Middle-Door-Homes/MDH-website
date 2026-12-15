import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button, Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { LogoRow } from "@/components/logo-row";
import { CashComparison, Disclaimer, FourSteps, TwoDoors, WhatWeDo } from "@/components/step-down";
import { EXAMPLE, HEADLINE, TAX_CLAIM, UPLIFT_RANGE, WALK_AWAY, WHO_WE_ARE } from "@/lib/copy";

export const metadata: Metadata = {
  title: {
    absolute: "Middle Door Homes | Take home more cash when you sell your building",
  },
  description:
    "We help long-term property owners maximize their cash when they sell their building. Take part of your cash on day one and cash out the rest on your schedule.",
  alternates: { canonical: "/" },
};

const THREE_PROOFS = [
  {
    promise: "Take home more cash",
    stat: UPLIFT_RANGE,
    statLabel: "more cash, estimated",
    body: `Compared with a traditional sale, depending on the building. Spreading your sale over several years ${TAX_CLAIM}, and you benefit from the value we add.`,
  },
  {
    promise: "Start your exit today",
    stat: "Day one",
    statLabel: "take part of your cash",
    body: "Take part of your cash as soon as your building moves into its LLC, and step out of landlord work the same day.",
  },
  {
    promise: "Backed by operators",
    stat: "30,000+",
    statLabel: "units owned and operated",
    body: "Our team improves operations and renovates where it pays back, so your building is worth more when you cash out.",
  },
];

const TEAM = [
  { name: "Jack Elzinga", title: "Managing Partner", photo: "/images/jack-elzinga-v4.jpg" },
  { name: "Jose Torres", title: "Partner & CEO", photo: "/images/jose-torres-v4.jpg" },
  { name: "Mike Rozovics", title: "Partner & EVP Operations", photo: "/images/mike-rozovics-v4.jpg" },
  { name: "Bob Sievewright", title: "Principal, Acquisitions", photo: "/images/bob-sievewright-v4.jpg" },
];

const AUDIENCE_IMAGES = ["/images/nb-greystone.jpg", "/images/nb-sixflat-front.jpg", "/images/nb-garden-apartments.jpg"];

const AUDIENCE_CARDS = [
  {
    href: "/owners",
    eyebrow: "For property owners",
    title: "Take home more cash when you sell",
    body: "Take part of your cash on day one, step out of landlord work today, and cash out the rest on your schedule.",
    cta: "See what you could take home",
  },
  {
    href: "/brokers",
    eyebrow: "For brokers",
    title: "Get paid twice on the same building",
    body: "Your commission is paid on day one under your listing agreement, and you keep the right to list the building when it sells.",
    cta: "How brokers work with us",
  },
  {
    href: "/advisors",
    eyebrow: "For CPAs and advisors",
    title: "A tax-efficient exit for clients with large gains",
    body: "Help clients spread a sale across tax years and time their gains around their bracket and passive losses.",
    cta: "The tax mechanics",
  },
];

const FIT = [
  "You plan to sell a multifamily building",
  "You have held it for years and built a large gain",
  "Your debt is low relative to its value",
  "You manage it yourself, and you're ready to stop",
  "It needs work you don't want to take on",
];


const SERIF_H2 =
  "font-display text-[1.75rem] font-medium leading-[1.08] tracking-[-0.01em] text-[var(--mdh-title)] md:text-[1.95rem] xl:text-[2.1rem]";


const BRASS = "#b8894f";

export default function Home() {
  return (
    <main>
      {/* Hero: tall split panel, slow drift on the photo */}
      <section className="bg-[var(--mdh-ink)]">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:order-last lg:aspect-auto">
            <Image
              src="/images/hero-street-v2.jpg"
              alt="Tree-lined street of brick multifamily buildings"
              fill
              priority
              quality={95}
              sizes="100vw"
              className="object-cover object-[62%_center]"
            />
          </div>
          <div className="flex items-center px-5 pb-20 pt-10 sm:px-8 md:pb-24 md:pt-16 lg:min-h-[min(820px,calc(100vh-64px))] lg:pb-32 lg:pl-10 lg:pr-14 lg:pt-24 xl:pl-12">
            <div className="max-w-xl">
              <div className="hidden items-center gap-4 lg:flex">
                <span className="h-px w-10" style={{ background: BRASS }} />
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em]" style={{ color: BRASS }}>
                  Middle Door Homes
                </p>
              </div>
              <h1 className="font-display text-balance text-[2rem] font-normal leading-[1.04] tracking-[-0.015em] text-white sm:text-[2.5rem] lg:mt-6 lg:text-[3rem] xl:text-[3.25rem]">
                {HEADLINE}
              </h1>
              <p className="mt-5 text-[0.98rem] font-light leading-relaxed text-white/80 md:mt-7 md:text-[1.15rem]">
                {WALK_AWAY}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-10">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[var(--mdh-ink)] transition hover:bg-[var(--mdh-bg)]"
                >
                  Send us an address
                </Link>
                <a
                  href="tel:7084126898"
                  aria-label="Call us at (708) 412-6898"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white/10"
                >
                  Call us<span className="ml-2 hidden text-white/70 sm:inline">(708) 412-6898</span>
                </a>
                <Link href="/how-it-works" className="text-sm font-medium text-white/80 transition hover:text-white">
                  How a step-down sale works &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key figures: floating panel overlapping the hero */}
      <section className="relative z-10">
        <Container>
          <div className="-mt-12 grid grid-cols-3 divide-x divide-[var(--mdh-line)] bg-white shadow-[0_24px_60px_rgba(18,29,41,0.16)] md:-mt-20">
            {THREE_PROOFS.map((item) => (
              <div key={item.promise} className="px-3 py-6 text-center sm:px-8 sm:py-9 sm:text-left md:px-10 md:py-10">
                <p className="hidden text-[0.7rem] font-medium uppercase tracking-[0.2em] sm:block" style={{ color: BRASS }}>
                  {item.promise}
                </p>
                <p className="font-display text-[1.6rem] leading-none text-[var(--mdh-title)] lining-nums sm:mt-4 sm:text-[1.8rem] md:text-[2rem]">
                  {item.stat}
                </p>
                <p className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[var(--mdh-subtle)]">
                  {item.statLabel}
                </p>
                <p className="mt-4 hidden text-[0.93rem] leading-relaxed text-[var(--mdh-ink)] sm:block md:text-[0.95rem]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Statement over a full-width photo */}
      <section className="relative mt-16 overflow-hidden md:mt-24">
        <Image
          src="/images/nb-autumn-corner.jpg"
          alt=""
          fill
          quality={88}
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div className="absolute inset-0 bg-[rgba(14,22,32,0.55)]" />
        <Container className="relative py-24 md:py-36">
          <Reveal>
            <p className="font-display mx-auto max-w-6xl text-balance text-center text-[1.7rem] font-normal leading-[1.18] tracking-[-0.01em] text-white lining-nums md:text-[1.95rem] xl:text-[2.3rem]">
              Selling your building gives you cash in your pocket, but only after a tax hit, and without capturing the
              upside you know your building still has.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Two doors */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <Reveal>
          <TwoDoors />
          </Reveal>
        </Container>
      </section>

      {/* Who this is for: photo bleeds to the left edge */}
      <section className="pb-14 md:pb-20">
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[620px]">
            <Image
              src="/images/nb-brick-threeflats.jpg"
              alt="Brick three-flats on a tree-lined street"
              fill
              quality={90}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center px-5 pt-10 sm:px-8 lg:pl-16 lg:pr-10 lg:pt-0 xl:pr-12">
            <div className="max-w-xl">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                Who this is for
              </p>
              <h2 className={`mt-4 ${SERIF_H2}`}>Built for owners who are ready to sell</h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-[var(--mdh-ink)] md:text-[1rem]">
                You have built a large gain in your building. A traditional sale hands a big share of it to tax, and
                leaves the upside you know is there to the next owner. A step-down sale lets you take cash today and over
                time while we improve the building.
              </p>
              <ul className="mt-8 border-t border-[var(--mdh-line)]">
                {FIT.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-[var(--mdh-line)] py-4 text-[0.96rem] text-[var(--mdh-ink)]">
                    <span style={{ color: BRASS }} aria-hidden>
                      &#10003;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The math */}
      <section className="bg-[#f6f1e7] py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-20">
              <div>
                <div className="flex items-center gap-4">
                  <span className="h-px w-10" style={{ background: BRASS }} />
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em]" style={{ color: BRASS }}>
                    The math, illustrated
                  </p>
                </div>
                <h2 className="font-display mt-5 text-[1.75rem] font-normal leading-[1.08] tracking-[-0.01em] text-[var(--mdh-title)] lining-nums md:text-[1.95rem] xl:text-[2.1rem]">
                  On a {EXAMPLE.valueToday} building, about {EXAMPLE.difference} more cash.
                </h2>
                <p className="mt-6 text-[0.96rem] leading-relaxed text-[var(--mdh-ink)]">
                  Same building. A step-down sale spreads the tax over several years and adds the value our plan creates.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[var(--mdh-ink)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--mdh-ink-soft)]"
                  >
                    Get your building&apos;s numbers &rarr;
                  </Link>
                </div>
              </div>
              <CashComparison />
            </div>
          </Reveal>
        </Container>
      </section>


      {/* How it works */}
      <section id="how-it-works" className="py-14 md:py-20">
        <Container>
          <Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                How it works
              </p>
              <h2 className={`mt-4 ${SERIF_H2}`}>Maximizing your cash through a step-down sale</h2>
            </div>
            <p className="text-[0.98rem] leading-relaxed text-[var(--mdh-ink)] md:text-[1rem]">
              Step-down sales are common for large investors; we bring this tool to neighborhood multifamily real estate
              for the first time. You remain a passive owner, and can take cash out as it works for you.
            </p>
          </div>
          <div className="mt-12">
            <FourSteps />
          </div>
          <div className="mt-12">
            <Button href="/how-it-works">How a step-down sale works</Button>
          </div>
          </Reveal>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          <Reveal>
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em]" style={{ color: BRASS }}>
              What we do
            </p>
            <h2 className={`mt-4 ${SERIF_H2}`}>We raise your building&apos;s value before you cash out</h2>
            <div className="mt-10">
              <WhatWeDo />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Team: navy band */}
      <section className="bg-[var(--mdh-ink)] py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10" style={{ background: BRASS }} />
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em]" style={{ color: BRASS }}>
                  Our team
                </p>
              </div>
              <h2 className="font-display mt-5 text-[1.75rem] font-normal leading-[1.08] tracking-[-0.01em] text-white md:text-[1.95rem] xl:text-[2.1rem]">
                Billions of dollars of institutional housing experience
              </h2>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-white/75 md:text-[1rem]">
                {WHO_WE_ARE}
              </p>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-white/75 md:text-[1rem]">
                Our team has owned and operated 30,000+ units, managed a $10 billion+ residential portfolio, and earned
                20%+ returns on $100M+ of capex. We bring that playbook to neighborhood multifamily.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 self-center sm:grid-cols-2 sm:gap-y-8">
              {TEAM.map((member) => (
                <Link key={member.name} href="/about" className="group flex items-center gap-4">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20 md:h-24 md:w-24">
                    <Image src={member.photo} alt={member.name} fill quality={90} sizes="96px" className="object-cover object-top" />
                  </span>
                  <span>
                    <span className="block text-[1rem] font-medium leading-tight text-white group-hover:underline">{member.name}</span>
                    <span className="mt-1 block text-[0.68rem] font-medium uppercase tracking-[0.13em] text-white/55">
                      {member.title}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Team experience logos */}
      <section className="border-b border-[var(--mdh-line)] bg-white py-10 md:py-12">
        <Container>
          <p className="text-center text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[var(--mdh-subtle)]">
            Team experience from
          </p>
          <div className="mt-7">
            <LogoRow />
          </div>
        </Container>
      </section>

      {/* Audience routing */}
      <section className="py-14 md:py-20">
        <Container>
          <Reveal>
          <h2 className={SERIF_H2}>Find your path</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-10">
            {AUDIENCE_CARDS.map((card, idx) => (
              <Link key={card.href} href={card.href} className="group flex flex-col">
                <span className="relative mb-6 block aspect-[3/2] overflow-hidden">
                  <Image
                    src={AUDIENCE_IMAGES[idx]}
                    alt=""
                    fill
                    quality={85}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </span>
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em]" style={{ color: BRASS }}>
                  {card.eyebrow}
                </p>
                <h3 className="font-display mt-4 text-[1.2rem] font-normal leading-snug text-[var(--mdh-title)]">{card.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-[var(--mdh-ink)]">{card.body}</p>
                <p className="mt-6 text-[0.88rem] font-medium text-[var(--mdh-title)] transition group-hover:translate-x-1">
                  {card.cta} &rarr;
                </p>
              </Link>
            ))}
          </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-12">
        <Container>
          <Disclaimer className="max-w-5xl border-t border-[var(--mdh-line)] pt-6" />
        </Container>
      </section>

      {/* Closing over a full-width photo */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/nb-courtyard.jpg"
          alt=""
          fill
          quality={88}
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
        <div className="absolute inset-0 bg-[rgba(14,22,32,0.58)]" />
        <Container className="relative py-24 md:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-display text-balance text-[1.75rem] font-normal leading-[1.1] tracking-[-0.01em] text-white md:text-[1.95rem] xl:text-[2.1rem]">
              You built something real. Take home more of it.
            </h2>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-white/80">
              Send us an address, and we&apos;ll show you what a step-down sale could mean for your building.
            </p>
            <div className="mt-9">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[var(--mdh-ink)] transition hover:bg-[var(--mdh-bg)]"
              >
                Send us an address
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
