import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: "Log in",
  description: "Log in to your ADVOBIT workspace.",
};


export default function LoginPage() {
  return <AuthForm initialMode="login" />;
}
