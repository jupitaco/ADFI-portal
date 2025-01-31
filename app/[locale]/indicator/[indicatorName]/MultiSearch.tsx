import React, { useState, useEffect, useCallback } from "react";
import { X } from "lucide-react";

import style from "./Indicator.module.scss";
import { useQuery } from "@tanstack/react-query";
import {
  customPublicRequest,
  publicRequest,
} from "@/app/[locale]/utils/requestMethods";
import { cleanAndUniqueTitles } from "@/app/[locale]/utils/format";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useArrayFromUrl, useUpdateUrlWithArray } from "../../utils/urlHelpers";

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
  locations: any;
  setLocations: React.Dispatch<React.SetStateAction<string[]>>;
  regions: any;
  setRegions: React.Dispatch<React.SetStateAction<string[]>>;
  currentCountry: string;
  placeText: string;
  setPlaceText: React.Dispatch<React.SetStateAction<string>>;
  tags: SearchResult[];
  setTags: React.Dispatch<React.SetStateAction<SearchResult[]>>;
  chartData: any;
  setChartData: React.Dispatch<React.SetStateAction<any>>;
  addLocation: any;
  setAddLocation: React.Dispatch<React.SetStateAction<any>>;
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
  locations,
  setLocations,
  regions,
  setRegions,
  chartData,
  setChartData,
  addLocation,
  setAddLocation,
}) => {
  //const [tags, setTags] = useState<SearchResult[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [results, setResults] = useState<any>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentLang, setCurrentLang] = useState("englishName");
  const TAG_LIMIT = 6;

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

  const locale = useLocale();
  useEffect(() => {
    if (locale === "en") {
      setCurrentLang("englishName");
    } else if (locale === "fr") {
      setCurrentLang("french");
    } else if (locale === "pt") {
      setCurrentLang("portuguese");
    }
  }, [locale]);

  const countriesQuery = useQuery({
    queryKey: ["i_countries", inputValue],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/wildcard/search?query=${inputValue}`
      ).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("countries <> Query", countriesQuery?.data);

  // Debounce the search query
  const debouncedQuery = useDebounce(inputValue, 400);

  // Memoize the fetch function
  const fetchResults = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery) {
        setResults([]);
        return;
      }

      try {
        const countriesData: [] = await countriesQuery?.data;

        //console.log("countriesData", countriesData);

        //setResults(combinedResults);
        setResults(countriesData);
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
    fetchResults(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

  // const addTag = (result: SearchResult) => {
  //   if (
  //     tags.length < TAG_LIMIT &&
  //     !tags.some((tag) => tag.title === result.[currentLang])
  //   ) {
  //     setTags([...tags, result]);
  //     setLocations([...locations, result[currentLang]]);
  //     setInputValue("");
  //     setResults([]);
  //   }
  // };

  const updateUrl = useUpdateUrlWithArray();
  const selectedItems = useArrayFromUrl("locations");

  const handleSelection = (items: string[]) => {
    updateUrl(items, "locations");
  };
  const addTag = (result: any) => {
    if (
      tags.length < TAG_LIMIT &&
      !tags.some((tag) => tag.title === result[currentLang])
    ) {
      //setTags([...tags, { title: result[currentLang] }]); // Corrected: Create tag object
      // if (result?.type === "country") {
      setTags([...tags, { type: result?.type, title: result[currentLang] }]);
      setLocations([...locations, result?.englishName]);
      // } else if (result?.type === "region") {
      //   setLocations([...locations, result[currentLang]]);
      //   setRegions([...regions, result[currentLang]]);
      // }
      setAddLocation(addLocation + 1);
      setInputValue("");
      setResults([]);

      //handleSelection([...locations, result?.englishName]);
    }
  };

  const remChartData = (prevData: any, indexToRemove: number) => {
    const updatedData = prevData.filter(
      (_: any, index: any) => index !== indexToRemove
    );
    // console.log("After update:", updatedData);
    return updatedData;
  };

  function removeLocation(array: any, title: any) {
    const index = array.indexOf(title);
    if (index !== -1) {
      array.splice(index, 1);
    }
    return array;
  }

  const removeTag = (indexToRemove: number, title: string) => {
    // If removing default country tag, replace it immediately
    // if (indexToRemove === 0 && tags[0]?.title === currentCountry) {
    //   setTags([{ type: "country", title: currentCountry }, ...tags.slice(1)]);
    //   return;
    // }

    setTags(tags.filter((_, index) => index !== indexToRemove));
    // setLocations(
    //   locations.filter((_: any, index: any) => index !== indexToRemove)
    // );

    //console.log("current country", title);
    const remLoc = removeLocation(locations, title);
    //console.log("remLoc", remLoc);
    setLocations(remLoc);

    setChartData((prevData: any) =>
      prevData.filter((item: any) => item.region !== title)
    );

    //console.log("Before update:", chartData);

    //const removedData = remChartData(chartData, indexToRemove);
    // const removedData = chartData.filter((item: any) => item.region !== title);

    // setChartData(removedData);
    // setChartData((chartData: any) =>
    //   chartData.filter((_: any, index: any) => index !== indexToRemove)
    // );

    //console.log("after update real:", removedData);
    //console.log("after update state:", chartData);
  };

  //console.log("locations", locations);

  const clearAll = () => {
    // Reset to just the default country tag
    setTags([{ type: "country", title: currentCountry }]);
    setLocations([]);
    setChartData([]);
    setInputValue("");
    setResults([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const router = useRouter();

  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  return (
    <>
      <div>
        {/* {tags.length < TAG_LIMIT && ( */}
        <div className={style.searchBox}>
          <div className={style.groupTags}>
            {tags.map((tag, index) => (
              <div key={index} className={style.groupTag}>
                <span>
                  {isWidthLessThanOrEqual550() && tag.title.length > 7
                    ? `${tag.title.slice(0, 7)}...`
                    : tag.title}
                </span>
                {/* Only show remove button if it's not the default country tag */}
                {!(index === 0 && tag.title === currentCountry) ? (
                  <button
                    onClick={() => removeTag(index, tag.title)}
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
              ) : results?.length > 0 ? (
                <>
                  {results.map((result: any, index: any) => (
                    <div
                      key={`${result.type}-${result.englishName}-${index}`}
                      className={style.result}
                      onClick={() => addTag(result)}
                    >
                      <p>{result?.[currentLang]}</p>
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
