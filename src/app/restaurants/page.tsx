import type { Metadata } from "next";
import Image from "next/image";
import { AuditForm } from "@/components/AuditForm";
import { BrandLogo } from "@/components/BrandLogo";
import { DaylightExperience } from "@/components/DaylightExperience";
import { MediaShowcase } from "@/components/MediaShowcase";
import { ScrollNarrative } from "@/components/ScrollNarrative";
import { SectionIntro } from "@/components/SectionIntro";
import { SiteHeader } from "@/components/SiteHeader";
import { restaurantOffer as offer } from "@/content/restaurants";

export const metadata: Metadata = {
  title: "Films cinématographiques pour restaurants | DreamVibes Studio",
  description:
    "DreamVibes Studio transforme l’atmosphère des restaurants premium en expériences cinématographiques prêtes à publier et à mesurer.",
  alternates: { canonical: "/restaurants" },
  openGraph: {
    title: "Votre restaurant mérite d’être ressenti avant d’être réservé.",
    description:
      "Découvrez le Sprint Teaser Cinématique de DreamVibes Studio, une offre dédiée aux restaurants à l’identité forte.",
    images: ["/images/restaurants/hero-maison-solena.webp"],
    type: "website",
    locale: "fr_FR",
    siteName: "DreamVibes Studio",
  },
  twitter: { card: "summary_large_image" },
};

export default function RestaurantsPage() {
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <SiteHeader />
      <ScrollNarrative />

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/restaurants/hero-maison-solena.webp"
            alt="Terrasse méditerranéenne en pierre face à la mer, éclairée par des bougies à l’heure bleue"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="shell hero-content">
            <p className="eyebrow">{offer.eyebrow}</p>
            <h1 id="hero-title">{offer.title}</h1>
            <p className="hero-lead">{offer.subtitle}</p>
            <div className="cta-group">
              <a className="button" href="#audit">{offer.cta}</a>
              <p>{offer.reassurance}</p>
            </div>
          </div>
          <a className="scroll-cue" href="#manifeste" aria-label="Découvrir la suite de la page">
            <span>Découvrir</span><i aria-hidden="true" />
          </a>
        </section>

        <section className="section manifest-section" id="manifeste" aria-labelledby="manifest-title">
          <div className="shell manifest-inner" data-reveal>
            <p className="eyebrow">UNE EXPÉRIENCE AVANT UNE IMAGE</p>
            <h2 id="manifest-title">
              On ne réserve pas seulement une table. On réserve la manière dont on espère <em>se sentir.</em>
            </h2>
            <p>
              Une assiette attire le regard. Une atmosphère crée la projection. DreamVibes Studio construit le passage entre ce que votre restaurant montre et ce que vos futurs clients ont envie de vivre.
            </p>
          </div>
        </section>

        <DaylightExperience />

        <section className="section method-section" id="methode" aria-labelledby="method-title">
          <div className="shell">
            <div className="method-heading" data-reveal>
              <p className="eyebrow">LA MÉTHODE ÉTAT</p>
              <h2 id="method-title">Une émotion précise. Une grammaire sensorielle. Des signaux à observer.</h2>
            </div>

            <div className="method-story">
              {offer.method.map((item, index) => (
                <article
                  className={`method-chapter${item.word === "Tension" ? " method-chapter-visual" : ""}`}
                  key={`${item.letter}-${item.word}`}
                  data-reveal
                >
                  <div className="chapter-marker">
                    <span className="chapter-index">0{index + 1}</span>
                    <p><b>{item.letter}</b><span>{item.word}</span></p>
                  </div>
                  <div className="chapter-content">
                    <h3>{item.question}</h3>
                    <p>{item.text}</p>
                    {item.word === "Tension" ? (
                      <figure className="chapter-visual" data-reveal data-shift>
                        <div className="chapter-visual-image">
                          <Image
                            src="/images/restaurants/preparation-apres-midi.webp"
                            alt="Serveuse préparant les tables de Maison Soléna dans le calme de la fin d’après-midi"
                            fill
                            sizes="(min-width: 980px) 52vw, 100vw"
                          />
                        </div>
                        <figcaption><span>16:30 · LE SILENCE AVANT LE SERVICE</span>La tension naît aussi de ce qui se prépare encore.</figcaption>
                      </figure>
                    ) : null}
                    {item.word === "Traction" ? (
                      <ul className="metric-list" aria-label="Indicateurs suivis">
                        {offer.tractionMetrics.map((metric) => <li key={metric}>{metric}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section sensory-section" aria-labelledby="sensory-title">
          <div className="shell">
            <div className="sensory-heading" data-reveal>
              <p className="eyebrow">HEURE DORÉE → SOIRÉE</p>
              <h2 id="sensory-title">Ce que l’on ressent se construit dans les détails.</h2>
            </div>
            <div className="sensory-grid">
              <figure className="sensory-item sensory-food" data-reveal data-shift>
                <div className="sensory-image sensory-image-tall">
                  <Image
                    src="/images/restaurants/plat-signature.webp"
                    alt="Plat de poisson méditerranéen servi sur une table en lin à la lumière des bougies"
                    fill
                    sizes="(min-width: 980px) 50vw, 100vw"
                  />
                </div>
                <figcaption><span>LA MATIÈRE</span>Le goût commence bien avant la première bouchée.</figcaption>
              </figure>
              <figure className="sensory-item sensory-service" data-reveal data-shift>
                <div className="sensory-image sensory-image-portrait">
                  <Image
                    src="/images/restaurants/geste-service.webp"
                    alt="Serveur disposant délicatement une serviette près de verres en cristal"
                    fill
                    sizes="(min-width: 980px) 34vw, 100vw"
                  />
                </div>
                <figcaption><span>L’ATTENTION</span>Ce sont les gestes silencieux qui construisent la perception.</figcaption>
              </figure>
              <figure className="sensory-item sensory-chef" data-reveal data-shift>
                <div className="sensory-image sensory-image-wide">
                  <Image
                    src="/images/restaurants/chef-cuisine.webp"
                    alt="Chef terminant un plat à la flamme dans une cuisine ouverte"
                    fill
                    sizes="(min-width: 980px) 42vw, 100vw"
                  />
                </div>
                <figcaption><span>LE GESTE</span>Chaque détail peut devenir une scène mémorable.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section cinema-section" aria-labelledby="cinema-title">
          <div className="shell cinema-layout">
            <div className="cinema-copy" data-reveal>
              <p className="eyebrow">DÉMONSTRATION CINÉMATOGRAPHIQUE</p>
              <h2 id="cinema-title">Le soir où la Méditerranée ralentit</h2>
              <p>Une démonstration de la manière dont un restaurant peut devenir une expérience avant même la réservation.</p>
            </div>
            <div data-reveal>
              <MediaShowcase label={offer.demoLabel} summary={offer.demoSummary} />
            </div>
          </div>
        </section>

        <section className="projection-section" aria-labelledby="projection-title">
          <Image
            src="/images/restaurants/moment-partage.webp"
            alt="Deux personnes partageant un dîner calme sur une terrasse méditerranéenne face à la mer"
            fill
            sizes="100vw"
          />
          <div className="projection-shade" aria-hidden="true" />
          <div className="shell projection-inner" data-reveal>
            <p className="eyebrow">SOIRÉE · INTIMITÉ ET PARTAGE</p>
            <h2 id="projection-title">Le contenu ne doit pas seulement montrer le lieu. Il doit donner envie d’y vivre quelque chose.</h2>
            <p className="projection-copy">C’est cette projection que DreamVibes Studio cherche à construire.</p>
          </div>
        </section>

        <section className="section promise-section" aria-labelledby="promise-title">
          <div className="shell">
            <SectionIntro
              eyebrow="DE LA PROJECTION AU CONTENU"
              title="Une direction émotionnelle claire, puis un film prêt à publier."
              text="Nous transformons votre lieu, votre lumière, vos gestes et votre identité en une expérience visuelle cohérente — sans promettre ce qu’un contenu ne peut garantir seul."
              light
            />
            <div className="benefit-grid">
              {offer.benefits.map((benefit) => (
                <article className="benefit-card" key={benefit.number} data-reveal>
                  <span>{benefit.number}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>
            <ol className="step-list" aria-label="Déroulement du sprint">
              {offer.steps.map((step, index) => (
                <li key={step.title} data-reveal>
                  <span className="step-number">Étape {index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section deliverables-section" id="offre" aria-labelledby="deliverables-title">
          <div className="shell deliverables-layout">
            <div data-reveal>
              <SectionIntro
                eyebrow="L’OFFRE PILOTE"
                title="Tout ce qu’il faut pour passer d’une atmosphère à un teaser prêt à publier."
                text="Le périmètre est fixé avant la production. Une série de corrections est incluse, sans gestion complète de vos réseaux sociaux."
              />
              <div className="offer-card">
                <p className="eyebrow">SPRINT TEASER CINÉMATIQUE</p>
                <p className="price-label">Offre pilote</p>
                <p className="price">497 €</p>
                <p>Nombre limité de projets pilotes afin de construire les premières références DreamVibes Studio.</p>
                <a className="button" href="#audit">{offer.cta}</a>
                <small>L’audit vérifie si votre restaurant est adapté à l’offre avant tout engagement.</small>
              </div>
            </div>
            <div data-reveal>
              <p className="list-kicker">LIVRABLES INCLUS</p>
              <ul className="deliverable-list">
                {offer.deliverables.map((item, index) => (
                  <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section audience-section" aria-labelledby="audience-title">
          <div className="shell audience-grid">
            <div data-reveal>
              <SectionIntro
                eyebrow="POUR QUI ?"
                title="Pour les restaurants dont l’expérience mérite une mise en récit à sa hauteur."
                text="Le point de départ n’est pas le luxe pour le luxe. C’est une identité réelle et un moment pertinent à raconter."
                light
              />
            </div>
            <ul className="audience-list" data-reveal>
              {offer.audiences.map((audience, index) => (
                <li key={audience}><span aria-hidden="true">0{index + 1}</span>{audience}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <div className="shell faq-layout">
            <div className="faq-sticky" data-reveal>
              <SectionIntro
                eyebrow="FAQ"
                title="Les questions à clarifier avant de créer."
                text="Pas de promesse floue, pas de détail important repoussé après la signature."
              />
            </div>
            <div className="faq-list" data-reveal>
              {offer.faqs.map((faq, index) => (
                <details key={faq.question}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section audit-section" id="audit" aria-labelledby="audit-title">
          <div className="shell audit-layout">
            <div className="audit-copy" data-reveal>
              <p className="eyebrow">AUDIT ÉTAT · GRATUIT</p>
              <h2 id="audit-title">Quel moment vos futurs clients devraient-ils déjà ressentir ?</h2>
              <p>Partagez votre restaurant, votre actualité et l’émotion que vous voulez transmettre. L’audit sert d’abord à vérifier si le Sprint Teaser Cinématique est pertinent pour votre lieu.</p>
              <div className="audit-points">
                <p><span>01</span> Regard sur votre perception actuelle</p>
                <p><span>02</span> Premier territoire émotionnel</p>
                <p><span>03</span> Vérification de l’adéquation à l’offre</p>
              </div>
            </div>
            <div data-reveal><AuditForm /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <a className="footer-brand" href="#top" aria-label="DreamVibes Studio — retour en haut"><BrandLogo /></a>
            <p>Page d’offre dédiée aux restaurants</p>
          </div>
          <div>
            <p className="footer-label">CONTACT</p>
            <a href={`mailto:${offer.email}`}>{offer.email}</a>
          </div>
          <div>
            <p className="footer-label">INFORMATIONS</p>
            <a href="/politique-de-confidentialite">Politique de confidentialité</a>
            <a href="/mentions-legales">Mentions légales</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <p>© {new Date().getFullYear()} DreamVibes Studio</p>
          <a href="#top">Retour en haut ↑</a>
        </div>
      </footer>
    </>
  );
}
