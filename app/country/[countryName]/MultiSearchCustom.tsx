import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

import style from "./Country.module.scss";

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

const SearchMultiTagInput: React.FC<Props> = ({
  currentCountry,
  placeText,
  setPlaceText,
}: any) => {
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
    <>
      <div>
        {/* {tags.length < TAG_LIMIT && ( */}
        <div className={style.searchBox}>
          <div className={style.groupTags}>
            {tags.map((tag, index) => (
              <div key={index} className={style.groupTag}>
                <span>{tag.title}</span>
                {/* Only show remove button if it's not the default country tag */}
                {!(index === 0 && tag.title === currentCountry) && (
                  <button
                    onClick={() => removeTag(index)}
                    className={`rounded-full p-0.5 
                  ${style.tagBtn}`}
                  >
                    <X size={11} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onFocus={() => setPlaceText("")}
            placeholder={placeText}
          />
          {tags.length > 1 && (
            <div className={style.clearTag} onClick={clearAll}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="10" cy="10" r="10" fill="#F0F0F0" />
                <g clip-path="url(#clip0_3495_6659)">
                  <path
                    d="M13.125 6.875L6.875 13.125"
                    stroke="#525252"
                    stroke-width="1.04167"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M6.875 6.875L13.125 13.125"
                    stroke="#525252"
                    stroke-width="1.04167"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_3495_6659">
                    <rect
                      width="12.5"
                      height="12.5"
                      fill="white"
                      transform="translate(3.75 3.75)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          )}
          {inputValue && (
            <div className={style.searchDrop}>
              {isLoading ? (
                <div className="p-2">Loading...</div>
              ) : results.length > 0 ? (
                <>
                  {results.map((result, index) => (
                    <div
                      key={`${result.type}-${result.title}-${index}`}
                      className={style.result}
                      onClick={() => addTag(result)}
                    >
                      <p>{result.title}</p>
                      <div className={style.resTag}>
                        <p>{result.type}</p>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="p-2">No results found</div>
              )}
            </div>
          )}
        </div>
        {/* )} */}
      </div>
    </>
  );
};

export default SearchMultiTagInput;
