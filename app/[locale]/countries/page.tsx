"use client";
import React, { useContext, useEffect, useState } from "react";
import style from "./Countries.module.scss";
import { CircularProgress } from "@mui/material";

import { Link, useRouter } from "@/i18n/routing";
import { useQuery } from "@tanstack/react-query";
import { cleanString, cleanUrlPath } from "../utils/format";
import ShowScroll from "../components/ShowScroll";
import { useLocale, useTranslations } from "next-intl";
import { customPublicRequest } from "../utils/requestMethods";
import { CountryContext } from "../context/CountryContext";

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
  const [regionsList, setRegionsList] = useState<any>();
  const [activeLetter, setActiveLetter] = useState("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentLang, setCurrentLang] = useState<any>("englishName");
  //const [isLoading, setIsLoading] = useState(true);
  const t = useTranslations("Countries");
  const g = useTranslations("General");

  const router = useRouter();

  const countriesQuery = useQuery({
    queryKey: ["allCountries"],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/regions/grouped`
      ).then((res: any) => {
        return res;
      }),
  });
  console.log("countriesQuery", countriesQuery?.data?.data);

  const [CountryState, setCountryState] = useContext<any>(CountryContext);
  typeof window !== "undefined"
    ? localStorage.removeItem("selectedCountry")
    : null;

  const countrySelect = (country: any) => {
    console.log("country", country);

    // setCountryState({
    //   en: country?.englishName,
    //   fr: country?.french,
    //   pt: country?.portuguese,
    // });
    localStorage.setItem("selectedCountry", JSON.stringify(country));
    // alert(country[currentLang]);

    router.push(
      `/country/${
        country?.englishName && cleanUrlPath(country.englishName)
      }` as "/country/:slug"
    );
  };

  const filterCountries = (countries: string[]) => {
    // const excludedCountries = [
    //   "East African",
    //   "East Africa",
    //   "Southern Africa",
    //   "Africa",
    //   "West Africa",
    //   "Congo republic",
    //   "South",
    //   "Camroon",
    //   "North",
    //   "Sierra",
    // ];

    // First remove duplicates using Array.from() for better compatibility
    const uniqueCountries = Array.from(new Set(countries));

    // Then filter out excluded countries
    return uniqueCountries;
  };

  useEffect(() => {
    if (countriesQuery?.data?.data) {
      const data =
        countriesQuery?.data?.data?.countries &&
        countriesQuery?.data?.data?.countries;

      const cleanedCountries = filterCountries(
        countriesQuery?.data?.data?.countries
      );
      const regions = Array.from(new Set(countriesQuery?.data?.data?.regions));
      setCountriesList(cleanedCountries);
      console.log("regions", regions);

      //console.log("cleaned", cleanedCountries);
      setRegionsList(regions);
    }
  }, [countriesQuery?.data]);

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

  //console.log("countries list", countriesList);

  const uniqueFirstLetters = Array.from(
    new Set(
      countriesList
        .map((title: any) => title[currentLang].charAt(0).toUpperCase())
        .sort()
    )
  );

  const letters = ["All", ...uniqueFirstLetters];

  const filteredCountries = countriesList
    .filter(
      (country) =>
        activeLetter === "All" ||
        country[currentLang].charAt(0).toUpperCase() === activeLetter
    )
    .filter((country) =>
      country[currentLang].toLowerCase().includes(searchQuery.toLowerCase())
    );

  const groupedTitles = filteredCountries.reduce<GroupedTitles>(
    (acc, title) => {
      const firstLetter = title[currentLang].charAt(0).toUpperCase();
      if (!acc[firstLetter]) {
        acc[firstLetter] = [];
      }
      acc[firstLetter].push(title);
      return acc;
    },
    {}
  );

  //console.log("groupedTitles", groupedTitles);

  return (
    <div className={style.container}>
      <div className={style.content}>
        <div className={style.top} id="top">
          <h1>{t("title")}</h1>
          <p className="text-gray-600 mb-8">{t("subtitle")}</p>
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
              <g clipPath="url(#clip0_7854_8857)">
                <path
                  d="M14.6667 14.6668L13.3333 13.3335M7.66668 14.0002C8.49838 14.0002 9.32194 13.8363 10.0903 13.5181C10.8587 13.1998 11.5569 12.7333 12.145 12.1452C12.7331 11.5571 13.1996 10.8589 13.5179 10.0905C13.8362 9.3221 14 8.49853 14 7.66683C14 6.83512 13.8362 6.01156 13.5179 5.24317C13.1996 4.47477 12.7331 3.77659 12.145 3.18849C11.5569 2.60038 10.8587 2.13387 10.0903 1.81559C9.32194 1.49731 8.49838 1.3335 7.66668 1.3335C5.98697 1.3335 4.37606 2.00076 3.18833 3.18849C2.0006 4.37622 1.33334 5.98713 1.33334 7.66683C1.33334 9.34653 2.0006 10.9574 3.18833 12.1452C4.37606 13.3329 5.98697 14.0002 7.66668 14.0002Z"
                  stroke="#525252"
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
              placeholder={t("searchPlaceHolder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <ShowScroll />
        {countriesQuery?.isLoading ? (
          <div className={style.loadingBx}>
            <CircularProgress color="inherit" size="50px" />
            <p className="mt-4">{g("load")}</p>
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
                        {titles.map((title: any) => (
                          <div
                            // href={`/country/${cleanUrlPath(title)}`}
                            // href={
                            //   `/country/${
                            //     title?.englishName &&
                            //     cleanUrlPath(title?.englishName)
                            //   }` as "/country/:slug"
                            // }
                            onClick={() => countrySelect(title)}
                          >
                            <p key={title?.englishName}>
                              {title?.[currentLang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                <div className={style.regions}>
                  <h4>{t("regions")}</h4>

                  {regionsList.map((region: any) => (
                    <div
                      // href={
                      //   `/country/${cleanUrlPath(
                      //     region?.englishName
                      //   )}` as "/country/:slug"
                      // }
                      onClick={() => countrySelect(region)}
                      className={style.region}
                    >
                      <p>{region?.[currentLang]}</p>
                    </div>
                  ))}

                  {/* <Link href="/country/central_africa">
                    <p>Central Africa</p>
                  </Link>
                  <Link href="/country/eastern_africa">
                    <p>Eastern Africa</p>
                  </Link>
                  <Link href="/country/northern_africa">
                    <p>Northern Africa</p>
                  </Link>
                  <Link href="/country/southern_africa">
                    <p>Southern Africa</p>
                  </Link>
                  <Link href="/country/western_africa">
                    <p>Western Africa</p>
                  </Link> */}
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
