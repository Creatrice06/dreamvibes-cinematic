import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <a className="legal-brand" href="/restaurants" aria-label="Retour à l’offre restaurants"><BrandLogo priority /></a>
        <p className="eyebrow">INFORMATIONS</p>
        <h1>Politique de confidentialité</h1>

        <h2>Responsable du traitement</h2>
        <p>Bastien Ferrari, sous le nom commercial DreamVibes Studio. Contact : <a href="mailto:bastien.dreamvibes@gmail.com">bastien.dreamvibes@gmail.com</a>.</p>

        <h2>Données collectées</h2>
        <p>Le formulaire d’audit recueille les informations que vous saisissez : identité, coordonnées, restaurant, présence en ligne, objectif et émotion recherchée.</p>

        <h2>Finalité et base du traitement</h2>
        <p>Ces informations sont utilisées uniquement pour analyser votre demande, vérifier l’adéquation du restaurant au Sprint Teaser Cinématique et vous répondre.</p>
        <p>Le traitement repose sur votre consentement, exprimé au moment de l’envoi du formulaire.</p>

        <h2>Destinataire et traitement</h2>
        <p>La demande est reçue par DreamVibes Studio à l’adresse bastien.dreamvibes@gmail.com. L’envoi du formulaire est assuré par Resend et le site est hébergé par Vercel. Aucune donnée n’est vendue et l’application n’enregistre pas les demandes dans une base de données.</p>

        <h2>Durée de conservation</h2>
        <p>Les demandes sont conservées dans la messagerie pendant le temps nécessaire à leur traitement et, au maximum, trois ans à compter du dernier contact.</p>

        <h2>Vos droits</h2>
        <p>Vous pouvez demander l’accès, la rectification, la suppression ou la limitation du traitement de vos informations, vous opposer à leur traitement ou retirer votre consentement en écrivant à <a href="mailto:bastien.dreamvibes@gmail.com">bastien.dreamvibes@gmail.com</a>. Vous pouvez également adresser une réclamation à la CNIL.</p>

        <a className="text-link" href="/restaurants#top">← Retour à l’offre restaurants</a>
      </div>
    </main>
  );
}
