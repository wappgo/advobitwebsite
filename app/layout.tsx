import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "ADVOBIT | Your Entire Real Estate Marketing. Powered by AI.",
    template: "%s | ADVOBIT",
  },
  description:
    "ADVOBIT is an AI-powered real estate marketing and growth platform — content creation, social media, advertising, lead generation and marketing intelligence in one workspace.",
  keywords: ["real estate marketing", "AI marketing", "property marketing", "real estate CRM", "lead generation", "ADVOBIT"],
  openGraph: {
    title: "ADVOBIT | Your Entire Real Estate Marketing. Powered by AI.",
    description:
      "Create content, publish on social, run ads and capture leads — all in one AI-powered workspace for real estate.",
    siteName: "ADVOBIT",
    type: "website",
  },
  themeColor: "#091E3F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
