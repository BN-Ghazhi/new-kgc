import type { Metadata } from "next";
import BranchesDirectoryClient from "@/components/home/BranchesDirectoryClient";

export const metadata: Metadata = {
  title: "Branches",
  description: "Find a Kingdom Grace Chapel branch near you across Ghana.",
};

export default function BranchesPage() {
  return <BranchesDirectoryClient />;
}
