export default function Teaser({ blok }) {
  return (
    <div className="max-w-9/12 teaser text-xl font-semibold mb-3 mx-auto text-gray-800 text-center">
      <h2>{blok.headline}</h2>
    </div>
  );
}