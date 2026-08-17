"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ExternalLink, Radio, Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { churchInfo } from "@/data/site";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        // Deep purple. A white bar cut a bright stripe across the top of the
        // page, but matching the announcement bar's plum merged the two into
        // one flat slab. This sits darker and shifted toward violet, so the
        // header reads as its own tier while the gold and crest still pop.
        "sticky top-0 z-50 w-full border-b border-secondary/25 bg-purple-deep transition-shadow duration-300",
        scrolled && "shadow-lg"
      )}
    >
      <div className="container-app flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative h-10 w-10 shrink-0 sm:h-14 sm:w-14">
            <Image
              src={churchInfo.logo}
              alt="Kingdom Grace Chapel official logo"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm text-white sm:text-lg">
              {churchInfo.name}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-secondary-light md:inline">
              {churchInfo.slogan}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {mainNav.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => item.children && setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="link-underline flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium uppercase tracking-widest text-white/85 transition-colors duration-300 hover:text-white [--underline-inset:0.875rem]"
                aria-expanded={item.children ? openDropdown === item.label : undefined}
                aria-haspopup={item.children ? "true" : undefined}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-300",
                      openDropdown === item.label && "rotate-180"
                    )}
                    aria-hidden
                  />
                )}
              </Link>
              {item.children && openDropdown === item.label && (
                <div className="animate-fade-down absolute left-0 top-full w-64 rounded-card border border-grey-light border-t-2 border-t-secondary bg-white p-2 shadow-lg">
                  {item.children.map((child) =>
                    child.external ? (
                      <a
                        key={child.href}
                        href={child.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-control px-4 py-2.5 text-sm text-text-dark hover:bg-background-soft hover:text-primary"
                      >
                        {child.label}
                        <ExternalLink className="h-3.5 w-3.5 text-text-muted" aria-hidden />
                      </a>
                    ) : (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-control px-4 py-2.5 text-sm text-text-dark hover:bg-background-soft hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="/watch-live"
            size="sm"
            variant="accent"
            // `!hidden` is required: Button's base sets `inline-flex`, which
            // would otherwise win over a same-specificity `hidden` utility.
            className="!hidden lg:!inline-flex"
            icon={<Radio className="h-4 w-4" aria-hidden />}
          >
            Watch Live
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            // white/40, not /30: against the deep purple a 30% border falls
            // just under the 3:1 minimum for UI component boundaries.
            className="flex h-11 w-11 items-center justify-center rounded-control border border-white/40 text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
