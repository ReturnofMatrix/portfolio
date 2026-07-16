import GradientCard from "./GradientCard";

export default function SkillCard({ title, items }) {
  return (
    <GradientCard className="h-full">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold sm:text-xl text-accent-cyan">{title}</h3>
        <span className="hidden h-6 w-6 rounded-lg bg-gradient-to-br from-accent-cyan/20 via-accent-violet/15 to-accent-fuchsia/20 ring-gradient sm:inline-block" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-surface-border bg-surface/70 px-3 py-1 text-xs text-gray-300 ring-gradient sm:text-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </GradientCard>
  );
}
