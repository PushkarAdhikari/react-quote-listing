import { Copy } from "lucide-react";

export default function QuoteCard({ quote }) {
  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(`"${quote.content}" - ${quote.author}`);

      alert("Quote copied!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-md transition hover:shadow-xl dark:bg-slate-800">
      <p className="text-lg italic text-gray-700 dark:text-gray-300">
        "{quote.content}"
      </p>

      <div className="mt-4 flex items-center justify-between">
        <p className="font-semibold text-indigo-600">
          — {quote.author}
        </p>

        <button
          onClick={copyQuote}
          className="cursor-pointer rounded-lg p-2 transition hover:bg-gray-100 dark:hover:bg-slate-700"
        >
          <Copy size={18} />
        </button>
      </div>
    </div>
  );
}