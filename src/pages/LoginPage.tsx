import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import type { Location } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import "./AuthPages.css";

export function LoginPage() {
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from?.pathname ?? "/feed";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (status === "authed") {
    return <Navigate to="/feed" replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card" aria-labelledby="login-title">
        <h2 id="login-title" className="auth-card__title">
          Connexion
        </h2>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Field label="Nom d'utilisateur" htmlFor="login-username">
            <input
              id="login-username"
              type="text"
              className="auth-form__input"
              autoComplete="username"
              value={username}
              aria-invalid={error !== null}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Field>
          <Field label="Mot de passe" htmlFor="login-password">
            <input
              id="login-password"
              type="password"
              className="auth-form__input"
              autoComplete="current-password"
              value={password}
              aria-invalid={error !== null}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          {error && (
            <p className="field__error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Connexion…" : "Se connecter"}
          </button>
        </form>
        <p className="auth-card__switch">
          Pas encore de compte ? <Link to="/register">Créer un compte</Link>
        </p>
      </section>
    </Layout>
  );
}
