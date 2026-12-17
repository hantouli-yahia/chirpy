import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <section className="auth-card" aria-labelledby="not-found-title">
        <h2 id="not-found-title" className="auth-card__title">
          Page introuvable
        </h2>
        <p className="auth-card__switch">
          Cette page n'existe pas. <Link to="/feed">Retour au fil</Link>
        </p>
      </section>
    </Layout>
  );
}
