import React from "react";

interface DevUpLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showSlogan?: boolean;
}

export function DevUpLogo({
  variant = "dark",
  size = "md",
  showSlogan = false,
}: DevUpLogoProps) {
  const sizes = {
    sm: { box: "h-8 w-8", text: "text-lg", slogan: "text-[10px]" },
    md: { box: "h-9 w-9", text: "text-xl", slogan: "text-[11px]" },
    lg: { box: "h-11 w-11", text: "text-2xl", slogan: "text-xs" },
  }[size];

  const mainTextColor = variant === "light" ? "text-white" : "text-[#06143B]";
  const subTextColor = variant === "light" ? "text-slate-300" : "text-slate-500";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${sizes.box} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#06143B] via-[#087CFF] to-[#00D9E8] shadow-md shadow-[#087CFF]/25`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-full w-full p-1.5" fill="none">
          {/* Monograma estilizado D + U com seta ascendente de crescimento digital */}
          <path
            d="M7 10H15.5C20.2 10 23.5 13.4 23.5 18.5C23.5 23.6 20.2 27 15.5 27H7V10Z"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 15V22.5C22.5 25.6 24.8 27.8 27.8 27.8C30.8 27.8 33 25.6 33 22.5V12"
            stroke="#00D9E8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M29.2 14.5L33 10.5L36.8 14.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight ${sizes.text} ${mainTextColor}`}>
          <span className="text-[#087CFF]">D</span>ev{" "}
          <span className="bg-gradient-to-r from-[#087CFF] to-[#00D9E8] bg-clip-text text-transparent">
            U
          </span>
          p
        </span>
        {showSlogan && (
          <span className={`${sizes.slogan} mt-0.5 font-medium ${subTextColor}`}>
            Páginas que impulsionam seus planos
          </span>
        )}
      </div>
    </div>
  );
}

