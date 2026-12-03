export default function Mascot() {
  return (
    <svg className="mascot" viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
      <line x1="60" y1="14" x2="60" y2="30" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <circle className="mascot-antenna" cx="60" cy="10" r="7" fill="#fde047" />
      <rect x="18" y="30" width="84" height="72" rx="24" fill="#ffffff" />
      <circle cx="44" cy="62" r="9" fill="#1f1b2e" />
      <circle cx="76" cy="62" r="9" fill="#1f1b2e" />
      <circle cx="47" cy="59" r="3" fill="#ffffff" />
      <circle cx="79" cy="59" r="3" fill="#ffffff" />
      <path d="M44 80 Q60 94 76 80" fill="none" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
      <circle cx="30" cy="80" r="5" fill="#fbcfe8" />
      <circle cx="90" cy="80" r="5" fill="#fbcfe8" />
    </svg>
  );
}
