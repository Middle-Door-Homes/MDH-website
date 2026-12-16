import type { Metadata } from "next";
import Image from "next/image";
import { Container, Eyebrow, Heading, Lead, Section } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Send Middle Door Homes your building's address for a worksheet comparing your estimated cash in a traditional sale and a step-down sale.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:gap-14 lg:grid-cols-[1fr_380px] lg:items-end">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <Heading className="mt-3">Contact Us</Heading>
              <Lead>
                Whether you&apos;re a property owner thinking about selling, a broker with a listing, or a CPA or
                advisor with a client, we&apos;d be glad to connect.
              </Lead>
              <Lead>
                Send us the address and we&apos;ll come back with your building worksheet: your estimated cash in a
                traditional sale and in a step-down sale, at no cost and with no commitment. Use the form below or
                reach us at{" "}
                <a
                  href="tel:7084126898"
                  className="font-medium text-[var(--mdh-title)] underline-offset-2 hover:underline"
                >
                  (708) 412-6898
                </a>
                {" "}or{" "}
                <a
                  href="mailto:acquisitions@middledoorhomes.com"
                  className="font-medium text-[var(--mdh-title)] underline-offset-2 hover:underline"
                >
                  Acquisitions@MiddleDoorHomes.com
                </a>
                .
              </Lead>
            </div>
            <div className="relative hidden h-[280px] overflow-hidden lg:block">
              <Image
                src="/images/nb-entrance.jpg"
                alt="Building entrance with stone steps and a wooden door"
                fill
                quality={90}
                sizes="(min-width: 1024px) 380px, 100vw"
                className="object-cover object-[center_46%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="">
            <p className="text-[0.96rem] font-medium text-[var(--mdh-title)]">
              Send us an address for your building worksheet
            </p>
            <p className="mt-1 text-[0.92rem] leading-relaxed text-[var(--mdh-ink)]">
              An address is enough to start. We&apos;ll come back with your numbers and walk you through how a step-down sale works for your building.
            </p>
            <div className="mt-6 border-t border-[var(--mdh-line)] pt-6">
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
