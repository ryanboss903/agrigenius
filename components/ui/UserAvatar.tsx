"use client";

interface UserAvatarProps {
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  imageUrl?: string | null;
  className?: string;
  showBadge?: boolean;
}

const SIZE_MAP = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
  xl: "w-20 h-20 text-2xl",
};

export default function UserAvatar({
  name = "Farmer",
  size = "md",
  imageUrl = null,
  className = "",
  showBadge = false,
}: UserAvatarProps) {
  // If a legitimate custom photo URL is provided (and not the mock samuel placeholder)
  const hasValidCustomPhoto =
    imageUrl &&
    !imageUrl.includes("profile_samuel.png") &&
    (imageUrl.startsWith("http") || imageUrl.startsWith("data:") || imageUrl.startsWith("/api/scans/media"));

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "F";

  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${sizeClass} ${className}`}>
      {hasValidCustomPhoto ? (
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full rounded-full object-cover shadow-2xs border border-forest-600/20"
        />
      ) : (
        <div className="w-full h-full rounded-full bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 text-white font-extrabold flex items-center justify-center shadow-2xs border border-emerald-500/30 select-none">
          <span className="tracking-tight">{initials}</span>
        </div>
      )}

      {showBadge && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      )}
    </div>
  );
}
