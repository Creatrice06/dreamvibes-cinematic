import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/brand/DreamVibes_Studio_Gold_on_Night.svg"
      alt="DreamVibes Studio"
      width={1800}
      height={520}
      className={className}
      priority={priority}
    />
  );
}
