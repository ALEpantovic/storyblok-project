export default function Feature({ blok }) {
  return (
    <div className="feature text-xl font-semibold mb-3 text-gray-800 mx-auto">
      <span>{blok.name}</span>
    </div>
  );
}