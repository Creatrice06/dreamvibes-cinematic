import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
};

export default function LegalNoticePage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <a className="legal-brand" href="/restaurants" aria-label="Retour à l’offre restaurants"><BrandLogo priority /></a>
        <p className="eyebrow">INFORMATIONS</p>
        <h1>Mentions légales</h1>

        <h2>Éditeur du site</h2>
        <p>
          Bastien Ferrari<br />
          Nom commercial : DreamVibes Studio<br />
          164 avenue Victor Bellissime, Les Flamboyants<br />
          Saint-Laurent-du-Var, France<br />
          Contact : <a href="mailto:bastien.dreamvibes@gmail.com">bastien.dreamvibes@gmail.com</a>
        </p>

        <h2>Directeur de la publication</h2>
        <p>Bastien Ferrari</p>

        <h2>Hébergement</h2>
        <p>
          Vercel Inc.<br />
          440 N Barranca Avenue #4133<br />
          Covina, CA 91723, États-Unis<br />
          <a href="https://vercel.com" target="_blank" rel="noreferrer">vercel.com</a>
        </p>

        <p className="legal-notice">Les informations transmises sont utilisées uniquement pour répondre à votre demande d’audit. Elles ne constituent ni une commande ni un engagement contractuel.</p>
        <a className="text-link" href="/restaurants#top">← Retour à l’offre restaurants</a>
      </div>
    </main>
  );
}
