export default function BrandMark({ className = "h-8 w-8", variant = "gold" }) {
  const strokeColor =
    variant === "navy"
      ? "#0B162C"
      : variant === "ivory"
        ? "#FAF6EE"
        : "#D4A147";

  const accentColor = variant === "navy" ? "#C89236" : "#E5BE73";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer sacred arch frame */}
      <circle
        cx="20"
        cy="20"
        r="17.5"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      {/* Mountain peak & pilgrim path */}
      <path
        d="M9.5 26.5L17.2 14.5L21.5 21L24.5 16.5L30.5 26.5H9.5Z"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Rising saffron sun / north star */}
      <circle cx="20" cy="10.2" r="2.1" fill={accentColor} />
      {/* Subtle winding path motif inside base */}
      <path
        d="M17.5 26.5C18.5 24 21.5 24 22.5 26.5"
        stroke={accentColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
