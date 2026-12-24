import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Search",
  description: "Search properties with AI.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
