import Link from "next/link";
import { Container } from "./ui";
import { DISCLAIMER, TAGLINE } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--mdh-line)] bg-white/95">
      <Container className="py-8">
        <div className="flex flex-col gap-3 text-sm text-[var(--mdh-subtle)] md:flex-row md:items-center md:justify-between">
          <div>
            &copy; {new Date().getFullYear()} Middle Door Homes
            <span className="mx-2 text-[var(--mdh-line)]">|</span>
            {TAGLINE}
            <span className="mx-2 text-[var(--mdh-line)]">|</span>
            1021 W Adams St, Suite 200-30, Chicago, IL 60607
          </div>
          <div className="flex items-center gap-4">
            <Link href="/investor-login" className="hover:text-[var(--mdh-ink)]">
              Investor Login
            </Link>
            <a href="tel:7084126898" className="hover:text-[var(--mdh-ink)]">
              (708) 412-6898
            </a>
            <a href="mailto:acquisitions@middledoorhomes.com" className="hover:text-[var(--mdh-ink)]">
              Acquisitions@MiddleDoorHomes.com
            </a>
          </div>
        </div>

        <p className="mt-5 max-w-4xl text-xs leading-relaxed text-[var(--mdh-muted)] md:text-sm">
          {DISCLAIMER}
        </p>
      </Container>
    </footer>
  );
}
