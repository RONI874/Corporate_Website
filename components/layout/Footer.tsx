import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navLinks, siteConfig, services } from "@/lib/data";

const socialLinks = [
  { href: siteConfig.social.linkedin, label: "LinkedIn", mono: "in" },
  { href: siteConfig.social.twitter, label: "X / Twitter", mono: "X" },
  { href: siteConfig.social.github, label: "GitHub", mono: "gh" },
  { href: siteConfig.social.dribbble, label: "Dribbble", mono: "db" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 bg-ink-50 dark:border-ink-800 dark:bg-ink-950">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-600 dark:text-ink-400">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-xs font-semibold text-ink-600 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-ink-800 dark:text-ink-400 dark:hover:border-brand-400 dark:hover:text-brand-400"
                >
                  {item.mono}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-600 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-ink-600 transition-colors hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-950 dark:text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-600 dark:text-ink-400">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="leading-relaxed">{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-200 pt-8 sm:flex-row dark:border-ink-800">
          <p className="text-sm text-ink-500 dark:text-ink-500">
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-800 transition-colors hover:text-brand-600 dark:text-ink-200 dark:hover:text-brand-400"
          >
            Let&apos;s build something
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
