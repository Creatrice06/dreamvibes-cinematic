import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="header-brand" href="#top" aria-label="DreamVibes Studio — retour en haut">
          <BrandLogo priority />
        </a>
        <nav className="header-nav" aria-label="Navigation principale">
          <a href="#offre">L’offre</a>
          <a href="#methode">Méthode ÉTAT</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="button button-compact" href="#audit">
          Demander mon audit
        </a>
      </div>
    </header>
  );
}
