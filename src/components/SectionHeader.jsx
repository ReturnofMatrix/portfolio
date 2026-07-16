export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 sm:mb-10">
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300 ring-gradient">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-glowCyan" />
          <span className="text-gray-300">{eyebrow}</span>
          <span className="h-1 w-10 rounded-full bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-fuchsia opacity-80" />
        </p>
      ) : null}

      <h2 className="text-3xl font-bold sm:text-4xl">
        <span className="text-gradient">{title}</span>
      </h2>

      {subtitle ? (
        <p className="mt-3 max-w-3xl text-sm text-gray-400 sm:text-base">{subtitle}</p>
      ) : null}
    </div>
  );
}

