import LegalPage from "@/components/legal/LegalPage";

export const metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use ADVOBIT.",
};

export default function TermsPage() {
  return (
    <LegalPage
      badge="Terms of Service"
      title="Terms of Service"
      updated="December 2026"
      intro="By creating an account or using ADVOBIT, you agree to these terms. Please read them once; we've kept them short and clear."
      other={{ href: "/privacy-policy", label: "Privacy Policy" }}
      sections={[
        {
          title: "Using ADVOBIT",
          body: [
            "ADVOBIT provides AI-powered marketing tools for real estate businesses. You must be authorised to act for your business and provide accurate account information.",
            "You are responsible for keeping your login details secure and for activity under your account.",
          ],
        },
        {
          title: "Your content",
          body: [
            "You own the content you upload and the content generated for you. You confirm that you have the rights to use the property details, images and other material you add.",
            "You are responsible for reviewing AI-generated content before publishing it.",
          ],
        },
        {
          title: "Acceptable use",
          body: [
            "Do not use ADVOBIT for unlawful, misleading or harmful marketing, to spam people, or to infringe anyone's rights. Follow the rules of the platforms you connect, such as Meta, Google and WhatsApp.",
          ],
        },
        {
          title: "Plans and payments",
          body: [
            "Paid plans are billed as shown on the Pricing page. You can change or cancel your plan at any time; changes apply from the next billing cycle unless stated otherwise.",
          ],
        },
        {
          title: "Availability and changes",
          body: [
            "We work to keep ADVOBIT available and improving, but we do not guarantee uninterrupted service. We may update features or these terms, and will notify you of important changes.",
          ],
        },
        {
          title: "Limitation of liability",
          body: [
            "ADVOBIT is provided on an as-is basis. To the extent permitted by law, we are not liable for indirect losses, including lost leads or revenue, arising from use of the platform.",
          ],
        },
        {
          title: "Ending your account",
          body: [
            "You may stop using ADVOBIT or delete your account at any time. We may suspend accounts that break these terms.",
          ],
        },
      ]}
    />
  );
}
