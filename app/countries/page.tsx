"use client";
import React, { useEffect, useState } from "react";
import style from "./Countries.module.scss";
import { CircularProgress } from "@mui/material";
import Link from "next/link";

// import AlphabetFilter from "./AlphaFilter";
// import CountriesRegions from "./CountriesRegionsv2";

interface Country {
  attributes: {
    title: string;
  };
}

interface JsonApiResponse {
  data: Country[];
}

interface GroupedTitles {
  [key: string]: string[];
}

const Countries = () => {
  const [countriesList, setCountriesList] = useState<string[]>([]);
  const [activeLetter, setActiveLetter] = useState("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth", // for a smooth scrolling effect
      });
    };
    scrollToTop();
  }, []);

  // useEffect(() => {
  //   fetch("https://adfiportal.online/jsonapi/node/all_countries")
  //     .then((response) => response.json())
  //     .then((data: JsonApiResponse) => {
  //       const cleanedTitles = data.data
  //         .map((item) =>
  //           item.attributes.title
  //             .replace(/[-–].*$/, "")
  //             .replace(/\d+/g, "")
  //             .replace(/[^\w\s]/g, "")
  //             .trim()
  //         )
  //         .filter((value, index, self) => self.indexOf(value) === index)
  //         .sort();

  //       setCountriesList(cleanedTitles);
  //       console.log("Total data:", data);
  //       console.log("Total items:", data.data.length);
  //       // console.log('Meta:', data?.meta);  // Check for pagination info
  //       // console.log('Links:', data?.links);
  //     })
  //     .catch((error) => console.error("Error fetching titles:", error));
  // }, []);

  const fetchAllAndCleanCountries = async () => {
    try {
      setIsLoading(true);
      const fetchAllPages = async (path: string): Promise<any[]> => {
        let results: any = [];
        let nextUrl = `${path}?page[limit]=500`;

        while (nextUrl) {
          const response = await fetch(nextUrl);
          const data: any = await response.json();
          results = [...results, ...data.data];
          nextUrl = data.links?.next?.href;
        }
        return results;
      };

      const data = await fetchAllPages(
        "https://adfiportal.online/jsonapi/node/all_countries"
      );
      console.log("Total data:", data);
      //console.log("Total items:", data.data.length);

      const cleanedTitles = data
        .map((item) =>
          item.attributes.title
            // .replace(/[-–].*$/, "")
            //.replace(/\d+/g, "")
            //.replace(/[^\w\s]/g, "")
            .trim()
        )
        .filter((value, index, self) => self.indexOf(value) === index)
        .sort();

      setCountriesList(cleanedTitles);
    } catch (error) {
      console.error("Error fetching titles:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAndCleanCountries();
  }, []);

  const uniqueFirstLetters = Array.from(
    new Set(
      countriesList.map((title: any) => title.charAt(0).toUpperCase()).sort()
    )
  );

  const letters = ["All", ...uniqueFirstLetters];

  const filteredCountries = countriesList
    .filter(
      (country) =>
        activeLetter === "All" ||
        country.charAt(0).toUpperCase() === activeLetter
    )
    .filter((country) =>
      country.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const groupedTitles = filteredCountries.reduce<GroupedTitles>(
    (acc, title) => {
      const firstLetter = title.charAt(0).toUpperCase();
      if (!acc[firstLetter]) {
        acc[firstLetter] = [];
      }
      acc[firstLetter].push(title);
      return acc;
    },
    {}
  );

  return (
    <div className={style.container}>
      <div className={style.content}>
        <div className={style.top}>
          <h1>Countries & Regions</h1>
          <p className="text-gray-600 mb-8">
            Explore country and regional data by searching for specific
            locations or selecting from the alphabetical list below.
          </p>
        </div>
        <div className={style.topTabs}>
          <div className={style.filters}>
            {letters.map((letter: any) => (
              <button
                key={letter}
                onClick={() => setActiveLetter(letter)}
                className={
                  activeLetter === letter ? style.activeLetter : style.letter
                }
              >
                {letter}
              </button>
            ))}
          </div>
          <div className={style.searchBox}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_7854_8857)">
                <path
                  d="M14.6667 14.6668L13.3333 13.3335M7.66668 14.0002C8.49838 14.0002 9.32194 13.8363 10.0903 13.5181C10.8587 13.1998 11.5569 12.7333 12.145 12.1452C12.7331 11.5571 13.1996 10.8589 13.5179 10.0905C13.8362 9.3221 14 8.49853 14 7.66683C14 6.83512 13.8362 6.01156 13.5179 5.24317C13.1996 4.47477 12.7331 3.77659 12.145 3.18849C11.5569 2.60038 10.8587 2.13387 10.0903 1.81559C9.32194 1.49731 8.49838 1.3335 7.66668 1.3335C5.98697 1.3335 4.37606 2.00076 3.18833 3.18849C2.0006 4.37622 1.33334 5.98713 1.33334 7.66683C1.33334 9.34653 2.0006 10.9574 3.18833 12.1452C4.37606 13.3329 5.98697 14.0002 7.66668 14.0002Z"
                  stroke="#525252"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_7854_8857">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <input
              type="text"
              placeholder="Search for country or region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        {isLoading ? (
          <div className={style.loadingBx}>
            <CircularProgress color="inherit" size="50px" />
            <p className="mt-4">Data Loading...</p>
          </div>
        ) : (
          <div className={style.countryGroups}>
            {Object.keys(groupedTitles).length > 0 ? (
              <>
                {Object.entries(groupedTitles).map(([letter, titles]) => (
                  <div className={style.countryGroup}>
                    <div key={letter}>
                      <h4>{letter}</h4>
                      <div className={style.countries}>
                        {titles.map((title) => (
                          <Link href={`/country/${title}`}>
                            <p key={title}>{title}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
                <div className={style.regions}>
                  <h4>Regions</h4>
                  <p>Central Africa</p>
                  <p>Eastern Africa</p>
                  <p>Northern Africa</p>
                  <p>Southern Africa</p>
                  <p>Western Africa</p>
                </div>
              </>
            ) : (
              <p className="italic text-gray-500 text-center m-8">
                No results found
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Countries;
