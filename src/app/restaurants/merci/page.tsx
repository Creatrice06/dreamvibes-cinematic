import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Demande d’audit reçue",
  description: "Confirmation de réception de votre demande d’audit ÉTAT.",
  robots: { index: false, follow: false },
};

export default function AuditThankYouPage() {
  return (
    <main className="thanks-page">
      <div className="thanks-shell">
        <a className="thanks-brand" href="/restaurants" aria-label="Retour à DreamVibes Studio">
          <BrandLogo priority />
        </a>
        <p className="eyebrow">DEMANDE BIEN REÇUE</p>
        <h1>Merci. Votre audit ÉTAT est bien parti.</h1>
        <p className="thanks-copy">
          Votre demande a été transmise à DreamVibes Studio. Je vais découvrir votre restaurant et je vous répondrai personnellement par e-mail.
        </p>
        <div className="thanks-actions">
          <a className="button" href="/restaurants">Revenir à l’offre</a>
          <a href="mailto:bastien.dreamvibes@gmail.com">bastien.dreamvibes@gmail.com</a>
        </div>
      </div>
    </main>
  );
}
