import { useEffect, useMemo, useState } from "react";
import Loader from "./components/Loader";
import QuoteCard from "./components/QuoteCard";

const API_URL =
  "https://api.freeapi.app/api/v1/public/quotes?page=1&limit=100";

export default function App() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const quotesPerPage = 12;

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch quotes");
        }

        const result = await response.json();

        setQuotes(result?.data?.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, []);

  const filteredQuotes = useMemo(() => {
    return quotes.filter((quote) => {
      const content = quote.content.toLowerCase();
      const author = quote.author.toLowerCase();
      const term = search.toLowerCase();

      return (
        content.includes(term) || author.includes(term)
      );
    });
  }, [quotes, search]);

  const totalPages = Math.ceil(
    filteredQuotes.length / quotesPerPage
  );

  const paginatedQuotes = filteredQuotes.slice((currentPage - 1) * quotesPerPage, currentPage * quotesPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="mb-3 text-center text-4xl font-bold text-indigo-600">
          Quotes Gallery
        </h1>

        <p className="mb-8 text-center text-gray-600 dark:text-gray-300">
          Discover inspiring quotes from great minds.
        </p>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by quote or author..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-xl border bg-white p-4 outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-slate-800 dark:text-white"
          />
        </div>

        {loading && <Loader />}

        {error && (
          <div className="rounded-lg bg-red-100 p-4 text-red-600">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          filteredQuotes.length === 0 && (
            <p className="text-center text-gray-500">
              No quotes found.
            </p>
          )}

        {!loading && !error && (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedQuotes.map((quote) => (
                <QuoteCard
                  key={quote._id}
                  quote={quote}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex flex-wrap justify-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  className="rounded-lg border px-4 py-2 disabled:opacity-50"
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(index + 1)
                    }
                    className={`rounded-lg px-4 py-2 ${currentPage === index + 1
                      ? "bg-indigo-600 text-white"
                      : "border"
                      }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, totalPages)
                    )
                  }
                  className="rounded-lg border px-4 py-2 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}