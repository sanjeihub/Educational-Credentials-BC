export default function LiquidGlassCard({
  tag = "[ 2025 ]",
  headline = (
    <>
      Taught by <span className="font-serif italic text-white/95">Industry</span>
      <br />
      Professionals
    </>
  ),
  description = (
    <>
      Real-world projects
      <br />
      from top engineers
    </>
  ),
  className = "",
}) {
  return (
    <div
      className={`liquid-glass-card w-[200px] h-[200px] p-4 flex flex-col items-center justify-center text-center select-none ${className}`}
    >
      <span className="text-white/60 text-[14px] mb-2 font-mono tracking-wider">
        {tag}
      </span>
      <h3
        className="text-white text-[18px] font-medium leading-tight mb-2"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {headline}
      </h3>
      <p
        className="text-white/50 text-[11px] leading-snug"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {description}
      </p>
    </div>
  );
}

