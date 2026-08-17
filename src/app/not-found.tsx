import Link from "next/link";
import { Compass } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 text-primary">
        <Compass className="h-7 w-7" aria-hidden />
      </span>
      <p className="mt-6 font-display text-6xl text-primary-dark">404</p>
      <h1 className="mt-2 font-display text-2xl text-primary-dark sm:text-3xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-text-muted">
        The page you&apos;re looking for may have moved or no longer exists.
        Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to Home</Button>
        <Button href="/contact" variant="ghost">
          Contact Us
        </Button>
      </div>
      <p className="mt-10 text-sm text-text-muted">
        Looking for something specific?{" "}
        <Link href="/sermons" className="text-primary underline">
          Browse sermons
        </Link>{" "}
        or{" "}
        <Link href="/events" className="text-primary underline">
          upcoming events
        </Link>
        .
      </p>
    </section>
  );
}
