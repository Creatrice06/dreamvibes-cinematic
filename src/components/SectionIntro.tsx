type SectionIntroProps = {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
};

export function SectionIntro({ eyebrow, title, text, light = false }: SectionIntroProps) {
  return (
    <div className={`section-intro${light ? " section-intro-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p className="section-lead">{text}</p> : null}
    </div>
  );
}
