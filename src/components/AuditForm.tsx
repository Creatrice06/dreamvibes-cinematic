"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const fallbackEmail = "bastien.dreamvibes@gmail.com";

export function AuditForm() {
  const router = useRouter();
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setStatus({ state: "submitting" });
    const formData = new FormData(form);
    const payload: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(formData.entries());
    payload.consent = formData.get("consent") === "on";

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "La demande n’a pas pu être envoyée.");
      }

      setStatus({
        state: "success",
        message: result.message || "Votre demande d’audit a bien été envoyée.",
      });
      form.reset();
      router.push("/restaurants/merci");
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error
            ? error.message
            : `L’envoi a échoué. Écrivez-nous à ${fallbackEmail}.`,
      });
    }
  }

  return (
    <form className="audit-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Prénom et nom</label>
          <input id="fullName" name="fullName" autoComplete="name" minLength={2} maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="restaurantName">Nom du restaurant</label>
          <input id="restaurantName" name="restaurantName" autoComplete="organization" minLength={2} maxLength={120} required />
        </div>
        <div className="field">
          <label htmlFor="city">Ville</label>
          <input id="city" name="city" autoComplete="address-level2" minLength={2} maxLength={100} required />
        </div>
        <div className="field">
          <label htmlFor="email">Adresse e-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={160} required />
        </div>
        <div className="field">
          <label htmlFor="phone">Téléphone <span>(facultatif)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </div>
        <div className="field">
          <label htmlFor="website">Site internet ou Instagram</label>
          <input id="website" name="website" autoComplete="url" maxLength={180} placeholder="https://… ou @votrecompte" required />
        </div>
        <div className="field">
          <label htmlFor="restaurantType">Type de restaurant</label>
          <select id="restaurantType" name="restaurantType" defaultValue="" required>
            <option value="" disabled>Sélectionnez une option</option>
            <option>Gastronomique</option>
            <option>Bistronomique</option>
            <option>Méditerranéen</option>
            <option>Indépendant premium</option>
            <option>Autre restaurant à identité forte</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="objective">Objectif principal</label>
          <select id="objective" name="objective" defaultValue="" required>
            <option value="" disabled>Sélectionnez une option</option>
            <option>Faire ressentir notre atmosphère</option>
            <option>Valoriser une carte ou une offre saisonnière</option>
            <option>Soutenir une ouverture de terrasse</option>
            <option>Promouvoir un service ou un événement</option>
            <option>Clarifier notre signature visuelle</option>
            <option>Autre objectif</option>
          </select>
        </div>
      </div>

      <div className="field field-full">
        <label htmlFor="desiredFeeling">Qu’aimeriez-vous que vos futurs clients ressentent ?</label>
        <textarea id="desiredFeeling" name="desiredFeeling" rows={5} minLength={10} maxLength={1000} required />
        <p className="field-hint">Une émotion, un moment ou une sensation suffit pour commencer.</p>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="companyWebsite">Votre site secondaire</label>
        <input id="companyWebsite" name="companyWebsite" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="consent" htmlFor="consent">
        <input id="consent" name="consent" type="checkbox" required />
        <span>
          J’accepte que mes données soient utilisées uniquement pour répondre à ma demande d’audit. Consultez notre <a href="/politique-de-confidentialite">politique de confidentialité</a>.
        </span>
      </label>

      <div className="form-footer">
        <button className="button" type="submit" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? "Envoi en cours…" : "Demander mon audit ÉTAT"}
        </button>
        <p>Aucun engagement. Vos informations ne sont pas revendues.</p>
      </div>

      {status.state === "success" ? (
        <p className="form-message form-success" role="status" tabIndex={-1}>{status.message}</p>
      ) : null}
      {status.state === "error" ? (
        <p className="form-message form-error" role="alert" tabIndex={-1}>
          {status.message} Vous pouvez aussi écrire à <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
        </p>
      ) : null}
    </form>
  );
}
