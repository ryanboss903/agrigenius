"use client";

interface UserAvatarProps {
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  imageUrl?: string | null;
  className?: string;
  showBadge?: boolean;
}

const SIZE_MAP = {
  xs: "w-6 h-6",
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-14 h-14",
  xl: "w-20 h-20",
};

export default function UserAvatar({
  name = "Farmer",
  size = "md",
  imageUrl = null,
  className = "",
  showBadge = false,
}: UserAvatarProps) {
  const hasValidCustomPhoto =
    imageUrl &&
    !imageUrl.includes("profile_samuel.png") &&
    (imageUrl.startsWith("http") || imageUrl.startsWith("data:") || imageUrl.startsWith("/api/scans/media"));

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
        /* Sleek modern AgriGenius seedling badge instead of awkward initials */
        <div className="w-full h-full rounded-full bg-forest-800 text-emerald-300 flex items-center justify-center shadow-2xs border border-emerald-500/20 select-none">
          <svg className="w-1/2 h-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22v-9" />
            <path d="M12 13C12 7.5 7.5 7 7 7c0 5.5 5 6 5 6z" />
            <path d="M12 10c0-4.5 4.5-5 5-5 0 4.5-5 5-5 5z" />
          </svg>
        </div>
      )}

      {showBadge && (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      )}
    </div>
  );
}
