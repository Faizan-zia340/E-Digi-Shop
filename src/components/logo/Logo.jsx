/* eslint-disable react/prop-types */
const Logo = ({ size = 40, showText = true, textClassName = "text-2xl" }) => (
  <span className="inline-flex items-center gap-2.5">
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="E-Digi Shop logo" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#EAA400" />
      <path d="M18 14h30v9H28v7h17v9H28v7h20v9H18z" fill="#3A0F24" />
      <circle cx="49" cy="49" r="5" fill="#FFF7E6" />
    </svg>
    {showText && <span className={`font-extrabold tracking-wide ${textClassName}`}>E-Digi Shop</span>}
  </span>
);
export default Logo;
