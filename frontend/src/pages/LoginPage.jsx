import AuthForm from "../components/AuthForm";
import { useAuthStore } from "../store/useAuthStore";

export default function LoginPage() {
  const { login, isLoggingIn } = useAuthStore();

  return <AuthForm pending={isLoggingIn} submit={login} />;
}
