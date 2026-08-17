import type { Metadata } from "next";
import EventsListingClient from "@/components/home/EventsListingClient";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming events and programmes at Kingdom Grace Chapel.",
};

export default function EventsPage() {
  return <EventsListingClient />;
}
