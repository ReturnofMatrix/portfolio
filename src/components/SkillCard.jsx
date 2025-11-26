export default function SkillCard({ title, items }) {
  return (
    <div className="p-6 bg-gray-900 rounded-xl shadow-lg border border-gray-700">
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <ul className="space-y-2 text-gray-300">
        {items.map((i) => (
          <li key={i}>• {i}</li>
        ))}
      </ul>
    </div>
  );
}