import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import "./AuthPages.css";

interface FieldErrors {
  username?: string;
  displayName?: string;
  password?: string;
}

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (status === "authed") {
    return <Navigate to="/feed" replace />;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = RegisterSchema.safeParse({ username, displayName, password });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "username" || key === "displayName" || key === "password") &&
          !nextErrors[key]
        ) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setPending(true);
    try {
      await register(
        parsed.data.username,
        parsed.data.password,
        parsed.data.displayName,
      );
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card" aria-labelledby="register-title">
        <h2 id="register-title" className="auth-card__title">
          Créer un compte
        </h2>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="Identifiant"
            htmlFor="register-username"
            hint="3 à 20 caractères (lettres, chiffres, _)"
            error={fieldErrors.username}
          >
            <input
              id="register-username"
              type="text"
              className="auth-form__input"
              autoComplete="username"
              value={username}
              aria-invalid={Boolean(fieldErrors.username)}
              onChange={(e) => {
                setUsername(e.target.value);
                if (fieldErrors.username) {
                  setFieldErrors((prev) => ({ ...prev, username: undefined }));
                }
              }}
            />
          </Field>

          <Field
            label="Nom affiché"
            htmlFor="register-display-name"
            hint="1 à 40 caractères"
            error={fieldErrors.displayName}
          >
            <input
              id="register-display-name"
              type="text"
              className="auth-form__input"
              autoComplete="name"
              value={displayName}
              aria-invalid={Boolean(fieldErrors.displayName)}
              onChange={(e) => {
                setDisplayName(e.target.value);
                if (fieldErrors.displayName) {
                  setFieldErrors((prev) => ({ ...prev, displayName: undefined }));
                }
              }}
            />
          </Field>

          <Field
            label="Mot de passe"
            htmlFor="register-password"
            hint="Au moins 6 caractères"
            error={fieldErrors.password}
          >
            <input
              id="register-password"
              type="password"
              className="auth-form__input"
              autoComplete="new-password"
              value={password}
              aria-invalid={Boolean(fieldErrors.password)}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
            />
          </Field>

          {serverError && (
            <p className="field__error" role="alert">
              {serverError}
            </p>
          )}

          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Création…" : "Créer un compte"}
          </button>
        </form>
        <p className="auth-card__switch">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
