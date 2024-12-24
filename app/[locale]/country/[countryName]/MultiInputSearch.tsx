import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface JsonApiResponse {
  data: Array<{
    attributes: {
      title: string;
    };
  }>;
}

interface Props {
  currentCountry: string;
}

const SearchMultiTagInput: React.FC<Props> = ({ currentCountry }) => {
  const [tags, setTags] = useState<SearchResult[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const TAG_LIMIT = 2;

  // Set default tag on component mount
  useEffect(() => {
    if (currentCountry) {
      setTags([
        {
          type: "country",
          title: currentCountry,
        },
      ]);
    }
  }, [currentCountry]);

  const fetchResults = async (searchQuery: string) => {
    if (!searchQuery) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      const [countriesResponse, indicatorsResponse] = await Promise.all([
        fetch(
          `https://adfiportal.online/jsonapi/node/all_countries?page[limit]=500`
        ),
        fetch(
          `https://adfiportal.online/jsonapi/node/indicators_and_metrics?page[limit]=500`
        ),
      ]);

      const countriesData: JsonApiResponse = await countriesResponse.json();
      const indicatorsData: JsonApiResponse = await indicatorsResponse.json();

      const combinedResults: SearchResult[] = [
        ...countriesData.data.map((item) => ({
          type: "country" as const,
          title: item.attributes.title,
        })),
        ...indicatorsData.data.map((item) => ({
          type: "indicator" as const,
          title: item.attributes.title,
        })),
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
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchResults(inputValue);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [inputValue]);

  const addTag = (result: SearchResult) => {
    if (
      tags.length < TAG_LIMIT &&
      !tags.some((tag) => tag.title === result.title)
    ) {
      setTags([...tags, result]);
      setInputValue("");
      setResults([]);
    }
  };

  const removeTag = (indexToRemove: number) => {
    // If removing default country tag, replace it immediately
    if (indexToRemove === 0 && tags[0]?.title === currentCountry) {
      setTags([{ type: "country", title: currentCountry }, ...tags.slice(1)]);
      return;
    }
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const clearAll = () => {
    // Reset to just the default country tag
    setTags([{ type: "country", title: currentCountry }]);
    setInputValue("");
    setResults([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="w-full max-w-2xl border rounded-lg p-2 bg-white relative">
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map((tag, index) => (
          <div
            key={index}
            className={`flex items-center gap-1 px-3 py-1 rounded-md text-white
              ${tag.type === "country" ? "bg-green-700" : "bg-blue-700"}`}
          >
            <span>{tag.title}</span>
            {/* Only show remove button if it's not the default country tag */}
            {!(index === 0 && tag.title === currentCountry) && (
              <button
                onClick={() => removeTag(index)}
                className={`rounded-full p-0.5 
                  ${
                    tag.type === "country"
                      ? "hover:bg-green-800"
                      : "hover:bg-blue-800"
                  }`}
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}
        {tags.length < TAG_LIMIT && (
          <div className="flex-1">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Search for indicators, compare countries or regions..."
              className="w-full outline-none"
            />
          </div>
        )}
      </div>

      {inputValue && (
        <div className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
          {isLoading ? (
            <div className="p-2">Loading...</div>
          ) : results.length > 0 ? (
            <ul>
              {results.map((result, index) => (
                <li
                  key={`${result.type}-${result.title}-${index}`}
                  onClick={() => addTag(result)}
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

      {tags.length > 1 && (
        <button onClick={clearAll} className="absolute right-3 top-3">
          <X size={20} className="text-gray-500 hover:text-gray-700" />
        </button>
      )}
    </div>
  );
};

export default SearchMultiTagInput;
