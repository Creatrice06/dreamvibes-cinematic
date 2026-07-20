"use client";

import { useState } from "react";

type MediaShowcaseProps = {
  label: string;
  summary: string;
};

export function MediaShowcase({ label, summary }: MediaShowcaseProps) {
  const [videoAvailable, setVideoAvailable] = useState(true);

  return (
    <figure className="media-showcase">
      <div className="media-frame">
        {videoAvailable ? (
          <video
            className="demo-video"
            controls
            playsInline
            preload="metadata"
            poster="/videos/dreamvibes-restaurant-poster.jpg"
            aria-describedby="demo-caption demo-summary"
            onError={() => setVideoAvailable(false)}
          >
            <source src="/videos/dreamvibes-restaurant-demo.mp4" type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo.
          </video>
        ) : (
          <div className="media-placeholder" role="img" aria-label="Aperçu du teaser conceptuel">
            <span className="placeholder-mark" aria-hidden="true">DV</span>
            <p>La démonstration vidéo sera bientôt disponible.</p>
          </div>
        )}
      </div>
      <figcaption id="demo-caption">{label}</figcaption>
      <details className="media-transcript">
        <summary>Résumé de la démonstration</summary>
        <p id="demo-summary">{summary}</p>
      </details>
    </figure>
  );
}
