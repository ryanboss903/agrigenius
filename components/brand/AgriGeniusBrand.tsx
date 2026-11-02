"use client";

import React from "react";

interface WheatIconProps {
  className?: string;
  size?: number;
  color?: string;
}

/**
 * Minimalist Wheat Stalk Icon — Inspired by Kenya Agriculture & Organic Simplicity
 * Rendered without any background box as requested.
 */
export function AgriGeniusWheatIcon({
  className = "w-8 h-8",
  size,
  color = "#2e7d5b",
}: WheatIconProps) {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 120"
      fill={color}
      style={style}
      className={`shrink-0 transition-transform ${className}`}
      aria-label="AgriGenius Wheat Icon"
    >
      <g>
        {/* Top Leaf */}
        <path d="M 50 4 C 58 14 58 24 50 30 C 42 24 42 14 50 4 Z" />
        {/* Tier 1 (Upper pair) */}
        <path d="M 46 36 C 36 34 26 35 20 40 C 26 49 37 50 46 47 Z" />
        <path d="M 54 36 C 64 34 74 35 80 40 C 74 49 63 50 54 47 Z" />
        {/* Tier 2 (Middle pair) */}
        <path d="M 46 55 C 36 53 26 54 20 59 C 26 68 37 69 46 66 Z" />
        <path d="M 54 55 C 64 53 74 54 80 59 C 74 68 63 69 54 66 Z" />
        {/* Tier 3 (Lower pair) */}
        <path d="M 46 74 C 36 72 26 73 20 78 C 26 87 37 88 46 85 Z" />
        <path d="M 54 74 C 64 72 74 73 80 78 C 74 87 63 88 54 85 Z" />
      </g>
    </svg>
  );
}

interface WordmarkProps {
  className?: string;
  textColor?: string;
}

/**
 * Clean Minimalist "agrigenius" Wordmark
 * Styled in clean lowercase geometric sans font as shown in inspiration
 */
export function AgriGeniusWordmark({
  className = "text-xl sm:text-2xl",
  textColor,
}: WordmarkProps) {
  return (
    <span
      className={`font-black tracking-tight lowercase font-display ${
        textColor || "text-[#2e7d5b] dark:text-emerald-400"
      } ${className}`}
    >
      agrigenius
    </span>
  );
}

interface LogoLockupProps {
  className?: string;
  iconSize?: number;
  showWordmark?: boolean;
  textColor?: string;
  iconColor?: string;
}

/**
 * Full Clean Logo Lockup (Standalone Wheat Icon + lowercase "agrigenius" name)
 */
export default function AgriGeniusLogo({
  className = "",
  iconSize = 34,
  showWordmark = true,
  textColor,
  iconColor,
}: LogoLockupProps) {
  return (
    <div className={`flex items-center gap-2 select-none group ${className}`}>
      <AgriGeniusWheatIcon
        size={iconSize}
        color={iconColor || "#2e7d5b"}
        className="group-hover:scale-105 transition-transform"
      />
      {showWordmark && (
        <AgriGeniusWordmark textColor={textColor} />
      )}
    </div>
  );
}
