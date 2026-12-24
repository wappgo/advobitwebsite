import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: "Get Started",
  description: "Create your ADVOBIT account and start marketing your properties with AI.",
};


export default function SignupPage() {
  return <AuthForm initialMode="signup" />;
}
