import GradientCard from "./GradientCard";

function getProjectMeta(title) {
  const t = String(title || "").toLowerCase();
  if (t.includes("chatbot")) {
    return { icon: "🤖", gradient: "from-accent-cyan/35 via-accent-violet/25 to-accent-fuchsia/25" };
  }
  if (t.includes("instachat") || t.includes("social")) {
    return { icon: "💬", gradient: "from-accent-fuchsia/30 via-accent-violet/25 to-accent-cyan/20" };
  }
  return { icon: "🧩", gradient: "from-accent-cyan/30 via-accent-violet/25 to-accent-amber/20" };
}

export default function Project({ title, period, stack, highlights, gitLink }) {
  const meta = getProjectMeta(title);

  return (
    <GradientCard>
      <div className="mb-5 overflow-hidden rounded-xl border border-surface-border bg-surface/50 ring-gradient">
        <div className={`relative px-4 py-4 sm:px-5 sm:py-5 bg-gradient-to-r ${meta.gradient}`}>
          <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_90%_10%,rgba(255,255,255,0.12),transparent_40%)]" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-surface/40 text-lg ring-gradient">
                {meta.icon}
              </span>
              <p className="truncate text-xs font-semibold uppercase tracking-[0.22em] text-gray-200/90">
                Featured build
              </p>
            </div>
            {period ? (
              <p className="shrink-0 text-xs font-medium text-gray-200/80">{period}</p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4 mb-3">
        <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
        <span className="hidden sm:block text-sm text-gray-400 shrink-0"> </span>
      </div>

      <p className="text-accent-cyan mb-5 italic text-sm sm:text-base">{stack}</p>

      <ul className="space-y-2.5 text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">
        {highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-accent-violet shrink-0 mt-1.5">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {gitLink ? (
        <a
          className="inline-flex items-center gap-2 rounded-xl border border-accent-violet/40 bg-surface/40 px-4 py-2.5 text-accent-violet transition-colors hover:border-accent-violet/70 hover:bg-accent-violet/10"
          href={gitLink}
          target="_blank"
          rel="noreferrer"
        >
          <span className="text-sm font-semibold">GitHub</span>
          <span className="text-sm">→</span>
        </a>
      ) : null}
    </GradientCard>
  );
}
