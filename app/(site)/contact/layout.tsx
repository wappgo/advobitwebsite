import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the ADVOBIT team — we typically reply within one business day.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
