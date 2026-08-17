"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronDown, ExternalLink, Radio, Phone, Mail } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { churchInfo } from "@/data/site";
import Button from "@/components/ui/Button";
import SocialLinks from "./SocialLinks";
import { cn } from "@/lib/utils";

/**
 * Mirrors `value`, but delayed by one animation frame when it flips to true.
 *
 * That delay is what makes a CSS enter-transition possible: the element must
 * first render in its "from" state so the browser has something to animate
 * away from. The update is scheduled in a frame callback rather than the
 * effect body, which React flags as a cascading render.
 */
function useDeferredFlag(value: boolean) {
  const [flag, setFlag] = useState(false);

  useEffect(() => {
    if (!value) {
      // Closing: the element is already mounted in its "to" state, so the exit
      // transition can start immediately. Scheduled in a frame callback rather
      // than the effect body to keep the update out of the render pass.
      const raf = requestAnimationFrame(() => setFlag(false));
      return () => cancelAnimationFrame(raf);
    }
    const raf = requestAnimationFrame(() => setFlag(true));
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return flag;
}

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  // The panel stays in the tree once rendered, so the slide-out can animate;
  // `inert` + `pointer-events-none` keep it harmless while off-screen.
  const entered = useDeferredFlag(open);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
          <div
            className={cn(
              "fixed inset-0 z-60 bg-primary-dark/60 transition-opacity duration-300 ease-out-soft lg:hidden",
              entered ? "opacity-100" : "pointer-events-none opacity-0"
            )}
            onClick={onClose}
            aria-hidden
          />
          {/* `inert` (React 19) removes the off-screen panel from the tab order
              and the a11y tree without unmounting it, so the slide-out can run. */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            inert={!open}
            className={cn(
              "fixed inset-y-0 right-0 z-70 flex w-full max-w-sm flex-col bg-primary text-white shadow-xl",
              "transition-transform duration-300 ease-out-soft lg:hidden",
              entered ? "translate-x-0" : "translate-x-full"
            )}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <span className="flex items-center gap-2.5">
                <span className="relative h-9 w-9 shrink-0">
                  <Image
                    src={churchInfo.logo}
                    alt="Kingdom Grace Chapel official logo"
                    fill
                    sizes="36px"
                    className="object-contain"
                  />
                </span>
                <span className="font-display text-base text-secondary-light">
                  {churchInfo.shortName} Menu
                </span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-control hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav
              aria-label="Mobile primary"
              className="flex-1 overflow-y-auto px-6 py-6"
            >
              <ul className="space-y-1">
                {mainNav.map((item) => (
                  <li key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded(
                              expanded === item.label ? null : item.label
                            )
                          }
                          aria-expanded={expanded === item.label}
                          className="flex w-full items-center justify-between rounded-control px-3 py-3 text-left text-base font-medium hover:bg-white/5"
                        >
                          {item.label}
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expanded === item.label ? "rotate-180" : ""
                            }`}
                            aria-hidden
                          />
                        </button>
                        {expanded === item.label && (
                          <ul className="ml-3 space-y-1 border-l border-white/10 pl-3">
                            {item.children.map((child) =>
                              child.external ? (
                                <li key={child.href}>
                                  <a
                                    href={child.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-between gap-2 rounded-control px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                                  >
                                    {child.label}
                                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                                  </a>
                                </li>
                              ) : (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={onClose}
                                    className="block rounded-control px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              )
                            )}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block rounded-control px-3 py-3 text-base font-medium hover:bg-white/5"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid gap-3">
              <Button
                href="/watch-live"
                variant="accent"
                className="w-full"
                icon={<Radio className="h-4 w-4" aria-hidden />}
              >
                Watch Live
              </Button>
              <Button href="/give" variant="outline" className="w-full">
                Giving
              </Button>
            </div>
          </nav>

          <div className="space-y-4 border-t border-white/10 px-6 py-5">
            <div className="space-y-2 text-sm text-white/80">
              <a href={churchInfo.contact.phoneLink} className="flex items-center gap-2.5 hover:text-white">
                <Phone className="h-4 w-4 text-secondary" aria-hidden />
                {churchInfo.contact.phone}
              </a>
              <a href={churchInfo.contact.emailLink} className="flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 text-secondary" aria-hidden />
                {churchInfo.contact.email}
              </a>
            </div>
            <SocialLinks links={churchInfo.social} />
          </div>
          </div>
    </>
  );
}
