export default function GradientCard({ children, className = "" }) {
  return (
    <div className={`group relative ${className}`}>
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-cyan/60 via-accent-violet/55 to-accent-fuchsia/55 opacity-35 blur-sm transition-opacity group-hover:opacity-55" />
      <div className="relative rounded-2xl border border-surface-border bg-surface-card/85 p-5 shadow-lg backdrop-blur ring-gradient transition-colors group-hover:border-accent-cyan/35 sm:p-7">
        {children}
      </div>
    </div>
  );
}

