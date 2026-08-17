"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "kgc-cookie-consent";

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reading localStorage requires the browser, so this state can only be
    // determined after mount (not during SSR) — a legitimate one-time sync.
    try {
      const seen = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (!seen) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-grey-light bg-white/98 px-5 py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur"
    >
      <div className="container-app flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-sm text-text-muted">
          We use cookies to improve your experience on this site.
          [Placeholder cookie notice — replace with verified policy details.]
          See our{" "}
          <Link href="/privacy" className="text-primary underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-light"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
