export default function Project({ title, stack, description, gitLink }) {
  return (
    <div className="bg-gray-900 p-8 rounded-xl border border-gray-700 shadow-lg">
      <h3 className="text-3xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4 italic">{stack}</p>
      <p className="text-gray-300 mb-6">{description}</p>
      <div className="flex gap-4">
        <a className="px-5 py-2 border rounded-lg " href={gitLink}>GitHub</a>
        <a className="px-5 py-2 border rounded-lg " href="#">Live Demo</a>
      </div>
    </div>
  );
}