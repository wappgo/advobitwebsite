import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Talk to Sales",
  description: "Talk to our sales team for a personalised demo and the right plan for your real estate business.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
