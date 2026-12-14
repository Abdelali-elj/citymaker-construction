import React from "react";
import Image from "next/image";

interface CityMakerLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

export function CityMakerLogo({
  variant = "dark",
  compact = false,
  className,
}: CityMakerLogoProps) {
  const src =
    variant === "light"
      ? "/images/bmbb-logo-light.png"
      : "/images/bmbb-logo-dark.png";

  const heightClass = className ?? (compact ? "h-11" : "h-14");

  return (
    <span className="inline-flex items-center select-none shrink-0">
      <Image
        src={src}
        alt="BMBB — Bâtir l'avenir, construire l'excellence"
        width={993}
        height={606}
        priority
        className={`${heightClass} w-auto object-contain`}
      />
    </span>
  );
}
