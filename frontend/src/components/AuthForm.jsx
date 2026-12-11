import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import "./AuthForm.css";

const nameField = { name: "fullName", label: "Full name", placeholder: "Jane Doe", autoComplete: "name", pattern: ".*\\S.*", Icon: User };
const emailField = { name: "email", label: "Email", placeholder: "name@example.com", autoComplete: "username", Icon: Mail };

export default function AuthForm({ isSignUp = false, pending, submit }) {
  const [showPassword, setShowPassword] = useState(false);
  const action = isSignUp ? "Create account" : "Sign in";
  const fields = [
    ...(isSignUp ? [nameField] : []),
    emailField,
    {
      name: "password",
      label: "Password",
      placeholder: isSignUp ? "At least 6 characters" : "Enter your password",
      autoComplete: isSignUp ? "new-password" : "current-password",
      minLength: isSignUp ? 6 : undefined,
      Icon: Lock,
    },
  ];

  function handleSubmit(event) {
    event.preventDefault();
    if (!pending) submit(Object.fromEntries(new FormData(event.currentTarget)));
  }

  return (
    <main className="auth-page">
      <section className="auth-page__card" aria-labelledby="auth-title">
        <h1 id="auth-title">{isSignUp ? action : "Welcome back"}</h1>
        <p className="auth-page__intro">
          {isSignUp ? "Join Sidechat to start messaging." : "Sign in to continue to Sidechat."}
        </p>

        <form className="auth-page__form" onSubmit={handleSubmit}>
          {fields.map(({ name, label, Icon, ...attributes }) => {
            const isPassword = name === "password";
            const type = isPassword && !showPassword ? "password" : name === "email" ? "email" : "text";

            return (
              <div className="auth-page__field" key={name}>
                <label htmlFor={`auth-${name}`}>{label}</label>
                <div className="auth-page__control">
                  <Icon size={18} aria-hidden="true" />
                  <input id={`auth-${name}`} name={name} type={type} required {...attributes} />
                  {isPassword && (
                    <button
                      type="button"
                      className="auth-page__toggle"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((visible) => !visible)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  )}
                  <span className="auth-page__check" aria-hidden="true"><Check size={13} /></span>
                </div>
              </div>
            );
          })}

          <div className="auth-page__dock">
            <button type="submit" className="auth-page__submit" disabled={pending}>
              {pending && <Loader2 className="auth-page__spinner" size={16} aria-hidden="true" />}
              {pending ? (isSignUp ? "Creating account…" : "Signing in…") : action}
            </button>
          </div>
        </form>

        <p className="auth-page__footer">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
          <Link to={isSignUp ? "/login" : "/signup"}>{isSignUp ? "Sign in" : "Sign up free"}</Link>
        </p>
      </section>
    </main>
  );
}
