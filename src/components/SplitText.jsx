// هر کلمه جداگانه ظاهر می‌شود. کلمه‌ها تقسیم می‌شوند نه حرف‌ها، تا حروف فارسی به هم وصل بمانند.
export default function SplitText({ text, className = "", step = 90 }) {
  return (
    <span className={`split ${className}`.trim()} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="split-word" aria-hidden="true" style={{ animationDelay: `${i * step}ms` }}>
          {word}
          {i < text.split(" ").length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
