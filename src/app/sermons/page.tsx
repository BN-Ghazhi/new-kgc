import type { Metadata } from "next";
import SermonLibraryClient from "@/components/home/SermonLibraryClient";

export const metadata: Metadata = {
  title: "Sermons and Messages",
  description:
    "Watch sermons, worship services and previous ministry broadcasts from Kingdom Grace Chapel on YouTube and Facebook.",
  openGraph: {
    title: "Sermons and Messages | Kingdom Grace Chapel",
    description:
      "Watch sermons, worship services and previous ministry broadcasts from Kingdom Grace Chapel on YouTube and Facebook.",
  },
};

export default function SermonsPage() {
  return <SermonLibraryClient />;
}
