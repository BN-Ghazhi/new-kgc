"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Kept mounted and faded out rather than unmounted, so it eases away
  // instead of vanishing. `invisible` + `aria-hidden` keep the hidden
  // state out of the tab order and away from screen readers.
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full",
        "bg-primary text-white shadow-lg sm:bottom-24",
        "transition-[opacity,transform,box-shadow] duration-500 ease-out-soft",
        "hover:-translate-y-0.5 hover:bg-primary-light hover:shadow-xl active:scale-95",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none invisible translate-y-3 opacity-0"
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden />
    </button>
  );
}
