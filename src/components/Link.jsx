import Link from "next/link";

export default function LinkBlock({ blok }) {
  return (
    <div className="max-w-9/12 my-6 p-5 rounded-xl border border-gray-200 mx-auto bg-white shadow-sm hover:shadow-md transition-shadow">
      
      {blok.TextAboveLink && (
        <h3 className="text-xl font-semibold mb-3 text-gray-800">
          {blok.TextAboveLink}
        </h3>
      )}

      {blok.link?.url && (
        <Link href={blok.link.url} target={"_self"} className="inline-block text-blue-600  font-medium  underline  underline-offset-2 hover:text-blue-800 hover:underline-offset-4transition-all">
          {blok.link.url}
        </Link>
      )}
    </div>
  );
}
