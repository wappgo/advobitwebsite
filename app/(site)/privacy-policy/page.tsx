import LegalPage from "@/components/legal/LegalPage";

export const metadata = {
  title: "Privacy Policy",
  description: "How ADVOBIT collects, uses and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      badge="Privacy Policy"
      title="Privacy Policy"
      updated="December 2026"
      intro="This policy explains what information ADVOBIT collects, how we use it and the choices you have. We keep it simple: we only collect what we need to run your marketing workspace."
      other={{ href: "/terms", label: "Terms of Service" }}
      sections={[
        {
          title: "Information we collect",
          body: [
            "Account details such as your name, email address, company name and phone number.",
            "Business content you add to ADVOBIT, including property details, images, leads and campaign data.",
            "Basic usage data such as pages visited, device type and browser, to help us improve the product.",
          ],
        },
        {
          title: "How we use your information",
          body: [
            "To provide and improve the ADVOBIT platform, including AI content, publishing, ads and CRM features.",
            "To communicate with you about your account, updates and support requests.",
            "To keep the platform secure and prevent misuse.",
          ],
        },
        {
          title: "Connected accounts",
          body: [
            "When you connect Facebook, Instagram, YouTube, LinkedIn, Google Ads or WhatsApp, we only use the permissions you approve. We never see your password and we never post without your instruction.",
            "You can disconnect any account at any time from Settings.",
          ],
        },
        {
          title: "Sharing of information",
          body: [
            "We do not sell your personal data. We share information only with trusted service providers who help us run ADVOBIT, or when required by law.",
          ],
        },
        {
          title: "Data security and retention",
          body: [
            "We use industry-standard safeguards to protect your data. We keep your information while your account is active and delete it on request, unless the law requires us to keep it.",
          ],
        },
        {
          title: "Your choices",
          body: [
            "You can access, update or delete your information from your account, or by contacting us. You can also opt out of marketing emails at any time.",
          ],
        },
      ]}
    />
  );
}
