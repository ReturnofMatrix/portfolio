import SectionHeader from "./SectionHeader";

const contactLinks = [
  { icon: "📞", label: "+91 89997 29065", href: "tel:+918999729065" },
  {
    icon: "✉️",
    label: "roshanbhogan007@gmail.com",
    href: "mailto:roshanbhogan007@gmail.com",
  },
  {
    icon: "🔗",
    label: "linkedin.com/in/roshanbhogan777",
    href: "https://www.linkedin.com/in/roshanbhogan777/",
  },
  {
    icon: "💻",
    label: "github.com/ReturnofMatrix",
    href: "https://github.com/ReturnofMatrix",
  },
];

export default function Contact() {
  return (
    <section className="border-t border-surface-border px-5 py-14 pb-20 sm:px-12 sm:py-20 sm:pb-24">
      <SectionHeader
        eyebrow="Reach out"
        title="Contact"
        subtitle="Best ways to reach me — I’m quick to respond."
      />
      <div className="space-y-4">
        {contactLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={link.href.startsWith("tel") || link.href.startsWith("mailto") ? undefined : "_blank"}
            rel={link.href.startsWith("tel") || link.href.startsWith("mailto") ? undefined : "noreferrer"}
            className="group flex items-center gap-3 rounded-2xl border border-surface-border bg-surface-card/80 px-4 py-4 text-gray-300 backdrop-blur ring-gradient transition-colors hover:border-accent-cyan/45 hover:text-white sm:px-5"
          >
            <span className="text-xl shrink-0">{link.icon}</span>
            <span className="break-all text-sm sm:text-base">{link.label}</span>
            <span className="ml-auto hidden rounded-full border border-surface-border bg-surface/70 px-3 py-1 text-xs text-gray-300 ring-gradient transition-colors group-hover:border-accent-violet/45 group-hover:text-accent-violet sm:inline-flex">
              Open →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
