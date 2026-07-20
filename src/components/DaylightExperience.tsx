"use client";

import Image from "next/image";
import { useState } from "react";

const moments = [
  {
    id: "midi",
    time: "12:30",
    label: "Midi",
    feeling: "Fraîcheur et désir immédiat",
    image: "/images/restaurants/dejeuner-mediterraneen.webp",
    alt: "Déjeuner méditerranéen lumineux sur la terrasse en pierre de Maison Soléna",
  },
  {
    id: "apres-midi",
    time: "16:30",
    label: "Après-midi",
    feeling: "Calme, silence et préparation",
    image: "/images/restaurants/preparation-apres-midi.webp",
    alt: "Terrasse calme de Maison Soléna pendant la préparation du service du soir",
  },
  {
    id: "heure-doree",
    time: "19:30",
    label: "Heure dorée",
    feeling: "Anticipation et transition",
    image: "/images/restaurants/heure-doree-maison-solena.webp",
    alt: "Terrasse de Maison Soléna baignée par la lumière dorée avant le dîner",
  },
  {
    id: "soiree",
    time: "21:30",
    label: "Soirée",
    feeling: "Intimité, rareté et partage",
    image: "/images/restaurants/moment-partage.webp",
    alt: "Couple partageant un dîner intime sur la terrasse nocturne de Maison Soléna",
  },
] as const;

type MomentId = (typeof moments)[number]["id"];

export function DaylightExperience() {
  const [activeId, setActiveId] = useState<MomentId>("midi");
  const activeMoment = moments.find((moment) => moment.id === activeId) ?? moments[0];

  return (
    <section className="section daylight-section" aria-labelledby="daylight-title">
      <div className="shell daylight-layout">
        <div className="daylight-copy" data-reveal>
          <p className="eyebrow">UNE JOURNÉE À MAISON SOLÉNA</p>
          <h2 id="daylight-title">Un même restaurant. Quatre manières de le désirer.</h2>
          <p>
            Du déjeuner aux premières bougies, la lumière, le rythme et les gestes transforment la perception du même lieu. Survolez chaque moment — ou touchez-le sur mobile — pour faire évoluer l’atmosphère.
          </p>
        </div>
        <figure className="daylight-figure" data-reveal data-shift>
          <div className="daylight-image">
            {moments.map((moment) => (
              <Image
                className={`daylight-moment-image${moment.id === activeId ? " is-active" : ""}`}
                key={moment.id}
                src={moment.image}
                alt={moment.id === activeId ? moment.alt : ""}
                aria-hidden={moment.id === activeId ? undefined : true}
                fill
                sizes="(min-width: 980px) 58vw, 100vw"
              />
            ))}
          </div>
          <figcaption aria-live="polite">
            Maison Soléna · Démonstration conceptuelle · {activeMoment.label}
          </figcaption>
        </figure>
      </div>

      <ol className="shell day-rhythm" aria-label="Les quatre atmosphères de la journée" data-reveal>
        {moments.map((moment) => {
          const isActive = moment.id === activeId;

          return (
            <li className={isActive ? "is-active" : undefined} key={moment.id}>
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`${moment.time}, ${moment.label} : ${moment.feeling}`}
                onClick={() => setActiveId(moment.id)}
                onFocus={() => setActiveId(moment.id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveId(moment.id);
                }}
              >
                <span>{moment.time}</span>
                <strong>{moment.label}</strong>
                <p>{moment.feeling}</p>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
