import React, { useState, useEffect, useCallback } from "react";

// Custom debounce hook
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface JsonApiResponse {
  data: Array<{
    attributes: {
      title: string;
      type: string;
    };
  }>;
}

const SearchDropdown: React.FC = () => {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Debounce the search query
  const debouncedQuery = useDebounce(query, 500);

  const cleanAndUniqueTitles = (
    data: JsonApiResponse,
    type: "country" | "indicator"
  ): SearchResult[] => {
    if (type === "country") {
      return Array.from(
        new Set(
          data.data.map((item) =>
            item.attributes.title
              .replace(/[-–].*$/, "")
              .replace(/\d+/g, "")
              .replace(/[^\w\s]/g, "")
              .trim()
          )
        )
      ).map((title) => ({
        type,
        title,
      }));
    }

    return data.data.map((item) => ({
      type,
      title: item.attributes.title,
    }));
  };

  // Memoize the fetch function
  const fetchResults = useCallback(async (searchQuery: string) => {
    if (!searchQuery) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const [countriesResponse, indicatorsResponse] = await Promise.all([
        fetch(
          `https://adfiportal.online/jsonapi/node/all_countries?page[limit]=999`
        ),
        fetch(`https://adfiportal.online/jsonapi/node/indicators_and_metrics`),
      ]);

      const countriesData: JsonApiResponse = await countriesResponse.json();
      const indicatorsData: JsonApiResponse = await indicatorsResponse.json();

      const combinedResults: SearchResult[] = [
        ...cleanAndUniqueTitles(countriesData, "country"),
        ...cleanAndUniqueTitles(indicatorsData, "indicator"),
      ]
        .filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => a.title.localeCompare(b.title));

      setResults(combinedResults);
    } catch (error) {
      console.error("Error fetching search results:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Effect that triggers on debounced query changes
  useEffect(() => {
    fetchResults(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for countries or indicators..."
        className="w-full p-2 border rounded"
      />

      {query && (
        <div className="absolute w-full mt-1 bg-white border rounded shadow-lg max-h-60 overflow-y-auto">
          {isLoading ? (
            <div className="p-2">Loading...</div>
          ) : results.length > 0 ? (
            <ul>
              {results.map((result, index) => (
                <li
                  key={`${result.type}-${result.title}-${index}`}
                  className="p-2 hover:bg-gray-100 cursor-pointer flex justify-between items-center"
                >
                  <span>{result.title}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      result.type === "country"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {result.type}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-2">No results found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
