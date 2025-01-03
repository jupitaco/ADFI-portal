import React, { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";

import style from "./Country.module.scss";
import { useQuery } from "@tanstack/react-query";
import {
  customPublicRequest,
  publicRequest,
} from "@/app/[locale]/utils/requestMethods";
import { cleanAndUniqueTitles } from "@/app/[locale]/utils/format";
import { useRouter } from "next/navigation";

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

interface Props {
  currentCountry: string;
  placeText: string;
  setPlaceText: React.Dispatch<React.SetStateAction<string>>;
  tags: SearchResult[];
  setTags: React.Dispatch<React.SetStateAction<SearchResult[]>>;
}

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
//

const SearchMultiTagInput: React.FC<Props> = ({
  currentCountry,
  placeText,
  setPlaceText,
  tags,
  setTags,
}) => {
  //const [tags, setTags] = useState<SearchResult[]>([]);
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

  // func
  // Debounce the search query
  const debouncedQuery = useDebounce(inputValue, 400);

  const countriesQuery = useQuery({
    queryKey: ["h_countries", inputValue],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/wildcard/search?query=${inputValue}`
      ).then((res: any) => {
        return res?.data;
      }),
  });

  //console.log("countries_ <<Query", countriesQuery);

  // Memoize the fetch function
  const fetchResults = useCallback(
    async (inputValue: string) => {
      if (!inputValue) {
        setResults([]);
        return;
      }
      console.log("searchQuery", inputValue);

      try {
        const countriesData: JsonApiResponse = await countriesQuery?.data;
        //const indicatorsData: JsonApiResponse = await indicatorsQuery?.data;

        const combinedResults: SearchResult[] = [
          ...cleanAndUniqueTitles(countriesData, "country"),
        ]
          .filter((item) =>
            item.title.toLowerCase().includes(inputValue.toLowerCase())
          )
          .sort((a, b) => a.title.localeCompare(b.title));
        console.log("combinedResults", combinedResults);

        setResults(combinedResults);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [countriesQuery?.data]
  );

  // Memoize the fetch function
  const fetchResultss = useCallback(
    async (inputValue: string) => {
      if (!inputValue) {
        setResults([]);
        return;
      }
      //console.log("searchQuery", searchQuery);

      try {
        const countriesData: [] = await countriesQuery?.data;

        const filterCountries = (countries: string[]) => {
          const excludedCountries = [
            "East African",
            "East Africa",
            "Southern Africa",
            "Africa",
            "West Africa",
            "Central Africa",
            "Central Republic African",
          ];

          // First remove duplicates using Array.from() for better compatibility
          const uniqueCountries = Array.from(new Set(countries));

          // Then filter out excluded countries
          return uniqueCountries.filter(
            (country) =>
              !excludedCountries.some((excluded) =>
                country.toLowerCase().includes(excluded.toLowerCase())
              )
          );
        };
        const filteredCountries = filterCountries(countriesData);

        console.log("filteredCountries", filteredCountries);

        //setResults(filteredCountries);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [countriesQuery?.data]
  );

  // Effect that triggers on debounced query changes
  useEffect(() => {
    const fetch = fetchResults(debouncedQuery);
    console.log("fetch", fetch);
    fetchResultss(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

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

  const router = useRouter();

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
                {!(index === 0 && tag.title === currentCountry) ? (
                  <button
                    onClick={() => removeTag(index)}
                    className={`rounded-full p-0.5 
                  ${style.tagBtn}`}
                  >
                    <X size={11} />
                  </button>
                ) : (
                  <button
                    onClick={() => router.back()} // go back to home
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
                <g clipPath="url(#clip0_3495_6659)">
                  <path
                    d="M13.125 6.875L6.875 13.125"
                    stroke="#525252"
                    stroke-width="1.04167"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.875 6.875L13.125 13.125"
                    stroke="#525252"
                    stroke-width="1.04167"
                    strokeLinecap="round"
                    strokeLinejoin="round"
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
              {countriesQuery.isLoading ? (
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
