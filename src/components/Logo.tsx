import React from "react";

interface LogoProps {
  className?: string;
  type?: "horizontal" | "vertical" | "emblem";
  iconSize?: number;
  textColor?: "dark" | "light";
}

export default function Logo({
  className = "",
  type = "horizontal",
  iconSize = 40,
  textColor = "dark",
}: LogoProps) {
  // Brand color references:
  // Primary Blue: #0F4FA8
  // Gradient Blue: #1D75D8 → #38B6FF
  // Deep Navy: #0A1F44

  const renderEmblem = () => (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm select-none"
    >
      <defs>
        {/* Gradients to replicate the premium 3D / metallic blue look */}
        <linearGradient id="emblemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38B6FF" />
          <stop offset="50%" stopColor="#1D75D8" />
          <stop offset="100%" stopColor="#0F4FA8" />
        </linearGradient>
        <linearGradient id="bodyGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0B3E84" />
          <stop offset="100%" stopColor="#1D75D8" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.15" />
        </filter>
      </defs>

      {/* Main diamond frame, consisting of overlapping elegant segments to look professional */}
      <g filter="url(#shadow)">
        {/* Diamond Outer Boundary: a rotated square */}
        <path
          d="M 50,8 L 92,50 L 50,92 L 8,50 Z"
          stroke="url(#emblemGradient)"
          strokeWidth="10"
          strokeLinejoin="miter"
          fill="none"
        />
        {/* Upper-right cut-out block to simulate the open ribbon layout */}
        <path
          d="M 64,22 L 88,46"
          stroke="#F7F9FC"
          strokeWidth="6"
          strokeLinecap="round"
          className="dark:stroke-slate-900" /* matching background if needed, but we keep it clean */
          opacity="0" /* Or we draw the inner elements precisely */
        />
      </g>

      {/* The stylized active senior figure inside */}
      {/* Head */}
      <circle cx="50" cy="36" r="7" fill="url(#emblemGradient)" />

      {/* Body: a dynamic person rising up and reaching towards the top right */}
      <path
        d="M 36,66 
           C 40,54, 46,47, 68,36 
           C 60,44, 48,56, 44,70 
           Z"
        fill="url(#bodyGradient)"
      />

      {/* Back Support line */}
      <path
        d="M 44,70 L 58,82 M 40,74"
        stroke="#1D75D8"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );

  if (type === "emblem") {
    return <div className={`inline-flex ${className}`}>{renderEmblem()}</div>;
  }

  if (type === "vertical") {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {/* Big Emblem */}
        <div className="mb-4">{renderEmblem()}</div>

        {/* Brand Korean Title */}
        <h1
          className={`text-2xl md:text-3xl font-bold tracking-tight ${
            textColor === "light" ? "text-white" : "text-[#0A1F44]"
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          라온시니어채움 <span className="text-[#1D75D8]">파트너스</span>
        </h1>

        {/* Divider Deco Lines */}
        <div className="flex items-center gap-2 my-2 w-full max-w-xs justify-center opacity-80">
          <span className={`h-[1px] w-8 ${textColor === "light" ? "bg-white/30" : "bg-[#0F4FA8]/30"}`}></span>
          <span className={`text-[10px] uppercase tracking-[0.2em] font-medium ${textColor === "light" ? "text-white/75" : "text-[#0F4FA8]"}`}>
            Raon Senior Chaeum Partners
          </span>
          <span className={`h-[1px] w-8 ${textColor === "light" ? "bg-white/30" : "bg-[#0F4FA8]/30"}`}></span>
        </div>

        {/* Centered Slogan */}
        <p className={`text-xs md:text-sm font-light mt-1 tracking-wide ${textColor === "light" ? "text-blue-200/90" : "text-[#0F4FA8]/90"}`}>
          함께 채우는 오늘, 더 나은 내일
        </p>
      </div>
    );
  }

  // DEFAULT: horizontal header-friendly logotype
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {renderEmblem()}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1">
          <span
            className={`text-lg font-bold tracking-tight ${
              textColor === "light" ? "text-white" : "text-[#0A1F44]"
            }`}
          >
            라온시니어채움 <span className="text-[#1D75D8]">파트너스</span>
          </span>
        </div>
        <span
          className={`text-[9px] tracking-[0.14em] font-semibold -mt-1 uppercase ${
            textColor === "light" ? "text-blue-200" : "text-[#0F4FA8]"
          }`}
        >
          Raon Senior Chaeum Partners
        </span>
      </div>
    </div>
  );
}
