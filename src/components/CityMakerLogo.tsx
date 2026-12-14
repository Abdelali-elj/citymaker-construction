import React from "react";

interface CityMakerLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  subtitle?: string;
  compact?: boolean;
}

export function CityMakerLogo({
  variant = "dark",
  showSubtitle = false,
  subtitle,
  compact = false,
}: CityMakerLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#1E293B]";
  const subColor = variant === "light" ? "text-slate-400" : "text-slate-500";
  const boxBg = variant === "light" ? "#0F172A" : "#1E293B";
  const strokeColor = variant === "light" ? "#334155" : "#1E293B";

  return (
    <span className="inline-flex items-center gap-2.5 select-none shrink-0">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          fill={boxBg}
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        {/* Structural crane & skyline geometric mark */}
        <path d="M9 30V18L16 14V30H9Z" fill="#0284C7" />
        <path d="M16 30V11L24 8V30H16Z" fill="#F8FAFC" />
        <path d="M24 30V16L31 19V30H24Z" fill="#F59E0B" />
        {/* Structural precision baseline */}
        <rect x="7" y="29.5" width="26" height="2.5" rx="1" fill="#F59E0B" />
        {/* Window grid ticks */}
        <rect x="18.5" y="13.5" width="3" height="2.2" rx="0.4" fill="#1E293B" />
        <rect x="18.5" y="18" width="3" height="2.2" rx="0.4" fill="#1E293B" />
        <rect x="18.5" y="22.5" width="3" height="2.2" rx="0.4" fill="#1E293B" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? "text-base" : "text-lg"
          } ${textColor}`}
        >
          City<span className="text-[#F59E0B]">Maker</span>
        </span>
        {showSubtitle && subtitle && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${subColor}`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
