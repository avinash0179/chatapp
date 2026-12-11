import AuthForm from "../components/AuthForm";
import { useAuthStore } from "../store/useAuthStore";

export default function SignUpPage() {
  const { signup, isSigningUp } = useAuthStore();

  return <AuthForm isSignUp pending={isSigningUp} submit={signup} />;
}
