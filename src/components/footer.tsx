import Link from "next/link";
import { Container } from "./ui";
import { DISCLAIMER, TAGLINE } from "@/lib/copy";

export function Footer() {
  return (
    <footer className="border-t border-[var(--mdh-line)] bg-white/95">
      <Container className="py-8">
        <div className="flex flex-col gap-3 text-sm text-[var(--mdh-subtle)] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1 sm:block">
            <span>&copy; {new Date().getFullYear()} Middle Door Homes</span>
            <span className="mx-2 hidden text-[var(--mdh-line)] sm:inline">|</span>
            <span>{TAGLINE}</span>
            <span className="mx-2 hidden text-[var(--mdh-line)] sm:inline">|</span>
            <span>1021 W Adams St, Suite 200-30, Chicago, IL 60607</span>
          </div>
          <div className="mt-2 flex flex-col gap-2 whitespace-nowrap sm:mt-0 sm:flex-row sm:items-center sm:gap-4">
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
