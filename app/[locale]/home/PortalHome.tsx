"use client";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Slider from "react-slick";
import { useLocale, useTranslations } from "next-intl";
//import { getTranslations } from "next-intl/server";

//import MapOne from "../components/charts/MapOne";
import style from "./PortalHome.module.scss";
//import Lines from "./assets/lines.svg";
import Image from "next/image";
import Reports from "../widgets/reports/Reports";

// import Chart1 from "./assets/chart1.png";
// import Chart2 from "./assets/chart2.png";
// import LeftOff from "./assets/leftoff.svg";
// import LeftOn from "./assets/lefton.svg";
// import RightOn from "./assets/righton.svg";
import Posts from "../widgets/posts/Posts";
//import SearchBox from "./SearchBox";
import { Link, useRouter } from "@/i18n/routing";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import {
  cleanAndUniqueTitles,
  cleanUrlPath,
  convertFieldName,
  convertFieldNameRe,
} from "../utils/format";
import DataSlider from "./DataSlider";
import { IndicatorContext } from "../context/IndicatorContext";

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
      field_metric_input_short_definit: string;
      type: string;
    };
  }>;
}
//

const PortalHome = () => {
  const t = useTranslations("Homepage");

  const [slideIndex, setSlideIndex] = useState(0);
  const [allCountries, setAllCountries] = useState<any>();
  const [placeText, setPlaceText] = useState(t("placeText") || "");
  const [focusOn, setFocusOn] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [results, setResults] = useState<any>([]);
  const [countriesList, setCountriesList] = useState<any>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [reports, setReports] = useState<any>();
  const [currentLang, setCurrentLang] = useState<any>("englishName");
  const [currentLang2, setCurrentLang2] = useState<any>("english");
  const [indicatorsList, setIndicatorsList] = useState<any>([]);

  // ui
  const customSlider = useRef<Slider | null>(null);
  const slideSettings = {
    dots: false,
    //fade: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    speed: 600,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    //centerMode: true,
    //centerPadding: 50,
    beforeChange: (current: any, next: any) => setSlideIndex(next),
    responsive: [
      {
        breakpoint: 1080,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  const handleFocus = () => {
    setPlaceText("");
    setFocusOn(true);
  };
  const handleBlur = () => {
    setPlaceText(t("placeText"));
    setFocusOn(false);
  };

  // func

  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  // Debounce the search query
  const debouncedQuery = useDebounce(searchQuery, 400);

  const countriesQuery = useQuery({
    queryKey: ["countriesSearch", searchQuery],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/wildcard/search?query=${searchQuery}`
      ).then((res: any) => {
        return res?.data;
      }),
    enabled: searchQuery.length > 3,
  });
  // searchQuery && countriesQuery
  //   ? console.log("countriess", countriesQuery?.data)
  //   : "";

  const indicatorsQuery = useQuery({
    queryKey: ["indicatorsSearch", searchQuery],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/indicator/wildcard/search?query=${searchQuery}`
      ).then((res: any) => {
        return res?.data;
      }),
    enabled: searchQuery.length > 3,
  });
  // searchQuery && countriesQuery
  //   ? console.log("indicators", indicatorsQuery?.data)
  //   : "";

  const locale = useLocale();

  useEffect(() => {
    if (locale === "en") {
      setCurrentLang("englishName");
      setCurrentLang2("english");
    } else if (locale === "fr") {
      setCurrentLang("french");
      setCurrentLang2("french");
    } else if (locale === "pt") {
      setCurrentLang("portuguese");
      setCurrentLang2("portuguese");
    }
  }, [locale]);

  const filterCountries = (countries: string[]) => {
    // First remove duplicates using Array.from() for better compatibility
    const uniqueCountries = Array.from(new Set(countries));

    // Then filter out excluded countries
    return uniqueCountries;
  };

  // Memoize the fetch function
  const fetchResults = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery) {
        setResults([]);
        return;
      }
      //console.log("searchQuery", searchQuery);

      try {
        const countriesData: [] = await countriesQuery?.data;
        const indicatorsData: [] = await indicatorsQuery?.data;

        //const filteredCountries = filterCountries(countriesData);

        //console.log("indicators data", indicatorsData);

        const indicatorsWithType =
          indicatorsData?.map((item: any) => ({
            ...item,
            type: "indicator",
          })) || [];

        // Combine the arrays
        const combinedResults = [...countriesData, ...indicatorsWithType];

        //console.log("combinedResults", combinedResults);

        setResults(combinedResults);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [countriesQuery?.data, indicatorsQuery?.data]
  );

  // Effect that triggers on debounced query changes
  useEffect(() => {
    fetchResults(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

  const allCountriesQuery = useQuery({
    queryKey: ["allCountries"],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/regions/grouped`
      ).then((res: any) => {
        return res;
      }),
  });
  //console.log("allCountries>", allCountriesQuery?.data?.data?.countries);

  // const allIndicatorsQuery = useQuery({
  //   queryKey: ["a_indicators"],
  //   queryFn: async () =>
  //     await customPublicRequest
  //       .get(
  //         `drupalconnection/indicators/fetch-first-indicators?title="Algeria"`
  //       )
  //       .then((res: any) => {
  //         return res;
  //       }),
  // });
  //console.log("all indicators", allIndicatorsQuery?.data?.data);

  //
  const indQuery = useQuery({
    queryKey: ["indicatorsGrouped"],
    queryFn: async () =>
      await customPublicRequest
        .get(`adfistreamone/indicators-ids-names/sorted`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  //console.log("indi query", indQuery?.data);

  // function combineSubItems(data: any) {
  //   // Combine all the sub-items into a single array //
  //   const combinedArray = Object.values(data).flat();

  //   return combinedArray;
  // }
  //data[currentLang]
  function combineSubItems(data: any) {
    // Combine all the sub-items into a single array
    const combinedArray = Object.values(data).flat();

    // Sort the array alphabetically based on data[currentLang]
    combinedArray.sort((a: any, b: any) => {
      const aValue = a[currentLang]?.toString().toLowerCase() || "";
      const bValue = b[currentLang]?.toString().toLowerCase() || "";
      return aValue.localeCompare(bValue);
    });

    return combinedArray;
  }

  useEffect(() => {
    const indicators = indQuery?.data && combineSubItems(indQuery?.data);
    //console.log("indicators", indicators);

    setIndicatorsList(indicators);
  }, [indQuery?.data]);

  const reportsQuery = useQuery({
    queryKey: ["caseStudies"],
    queryFn: async () =>
      await customPublicRequest
        // .get(`jsonapi/node/database_reports`)
        .get(`adfistreamone/reports/fetch-all-reports?page=1&limit=10`)
        .then((res: any) => {
          return res;
        }),
  });

  useEffect(() => {
    setReports(reportsQuery?.data?.data?.reports);
    //console.log("reports", reportsQuery?.data?.data?.reports);
  }, [reportsQuery?.data]);

  useEffect(() => {
    if (allCountriesQuery?.data?.data?.countries) {
      const filtered = filterCountries(
        allCountriesQuery?.data?.data?.countries
      );
      //console.log("filtered", filtered);

      allCountriesQuery?.data?.data?.countries && setAllCountries(filtered);
    }
  }, [allCountriesQuery?.data]);

  //for async functions
  //const t = await getTranslations("Homepage");
  const router = useRouter();
  const [indicatorState, setIndicatorState] = useContext<any>(IndicatorContext);

  const handleIndicator = (indicator: any) => {
    setIndicatorState({
      ...indicatorState,
      title: indicator && convertFieldName(indicator).replace(/\//g, "_"),
    });
    localStorage.setItem("currentIndicator", convertFieldName(indicator));
    setSearchQuery("");
    router.push(
      indicator &&
        (`/indicator/${cleanUrlPath(
          convertFieldName(indicator).replace(/\//g, "_")
        )}` as "/indicator/:slug")
    );
  };

  const handleCountry = (country: any) => {
    setSearchQuery("");
    // console.log("country", country);
    localStorage.setItem("selectedCountry", JSON.stringify(country));
    router.push(
      `/country/${
        country?.englishName && cleanUrlPath(country.englishName)
      }` as "/country/:slug"
    );
  };

  const indicatorSelect = (indicator: any) => {
    //console.log("indicator ><", indicator);
    const indiObj = {
      english: indicator?.translations?.en,
      french: indicator?.translations?.fr,
      portuguese: indicator?.translations?.pt,
    };
    localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
    router.push(
      `/indicator/${
        indicator?.translations &&
        cleanUrlPath(
          convertFieldName(indicator?.translations?.en).replace(/\//g, "_")
        )
      }` as "/indicator/:slug"
    );
  };
  const indicatorSelect2 = (indicator: any) => {
    // console.log("indicator ><", indicator);

    localStorage.setItem("currentIndicator", JSON.stringify(indicator));
    router.push(
      `/indicator/${
        indicator?.english &&
        cleanUrlPath(convertFieldName(indicator?.english).replace(/\//g, "_"))
      }` as "/indicator/:slug"
    );
  };

  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          {/* <div className={style.imgBg}>
            <Image src={Lines} alt="lines" />
          </div> */}
          <div className={style.explore}>
            {/* <SearchBox /> */}
            <div className={style.exploreTop}>
              <div className={style.titleTxt}>
                <h1>{t("title")}</h1>
                <p className="mt-2">{t("subtitle")}</p>
              </div>

              <div
                className={
                  focusOn
                    ? style.searchBox + " " + style.searchBoxActive
                    : style.searchBox
                }
              >
                <p className={style.smPlaceTxt}>{placeText}</p>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.3333 18.3334L16.6667 16.6667M9.58332 17.5C10.623 17.5 11.6524 17.2953 12.6129 16.8974C13.5734 16.4996 14.4461 15.9164 15.1813 15.1813C15.9164 14.4462 16.4995 13.5734 16.8974 12.6129C17.2952 11.6524 17.5 10.623 17.5 9.58335C17.5 8.54372 17.2952 7.51427 16.8974 6.55378C16.4995 5.59328 15.9164 4.72056 15.1813 3.98543C14.4461 3.25029 13.5734 2.66716 12.6129 2.26931C11.6524 1.87146 10.623 1.66669 9.58332 1.66669C7.48369 1.66669 5.47006 2.50076 3.98539 3.98543C2.50073 5.47009 1.66666 7.48372 1.66666 9.58335C1.66666 11.683 2.50073 13.6966 3.98539 15.1813C5.47006 16.6659 7.48369 17.5 9.58332 17.5Z"
                    stroke="#525252"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <input
                  type="text"
                  placeholder={isWidthLessThanOrEqual550() ? "" : placeText}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />

                {searchQuery && (
                  <div className={style.searchDrop}>
                    {countriesQuery.isLoading || indicatorsQuery.isLoading ? (
                      <div className="p-2">Loading...</div>
                    ) : results.length > 0 ? (
                      <>
                        {results.map((result: any, index: any) => (
                          <div
                            onClick={
                              result.type === "country" ||
                              result.type === "region"
                                ? () => handleCountry(result)
                                : () => indicatorSelect(result)
                            }
                            key={`${result.type}-${
                              result.name || result.indicatorName
                            }-${index}`}
                            className={style.result}
                          >
                            <p>
                              {result?.indicatorName
                                ? convertFieldNameRe(result?.indicatorName)
                                : result?.[currentLang]}
                            </p>
                            <div className={style.resTag}>
                              <p>{result.type}</p>
                            </div>
                          </div>
                        ))}
                      </>
                    ) : !countriesQuery.isLoading &&
                      !indicatorsQuery.isLoading &&
                      results.length === 0 ? (
                      <div className="p-2">No results found</div>
                    ) : null}
                  </div>
                )}
              </div>

              <div className={style.exploreOther}>
                <p className="mt-7">
                  {t("explore")}
                  <Link href={`/countries` as `/`}>
                    {" "}
                    <span>{t("co/re")}</span>
                  </Link>{" "}
                  {t("or")}
                  <Link href={`/indicators` as `/`}>
                    {" "}
                    <span>{t("ind")}</span>
                  </Link>
                </p>
              </div>
            </div>
            <div className={style.exploreBoxes}>
              <div className={style.exploreBox}>
                <div className={style.eBox}>
                  <div className={style.boxTop}>
                    <p>{t("box1")}</p>
                  </div>
                  <div className={style.boxBody}>
                    <ul className={style.countries}>
                      {allCountriesQuery?.isLoading && (
                        <div className={style.loader}>Loading...</div>
                      )}
                      {allCountriesQuery?.data &&
                        allCountries?.map((result: any) => (
                          <li key={result?.englishName}>
                            <div
                              className="cursor-pointer"
                              onClick={() => handleCountry(result)}
                            >
                              {result?.[currentLang]}
                            </div>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                <Link href={`/countries` as `/`} className={style.boxBtn}>
                  <button>{t("box1Btn")}</button>
                </Link>
              </div>
              <div className={style.exploreBox}>
                <div className={style.eBox}>
                  <div className={style.boxTop}>
                    <p>{t("box2")}</p>
                  </div>
                  <div className={style.boxBody}>
                    <ul className={style.sources}>
                      {/* <li>Population size</li> */}
                      {indQuery?.isLoading && (
                        <div className={style.loader}>Loading...</div>
                      )}
                      {/* {allIndicatorsQuery?.data?.data &&
                        Object.entries(allIndicatorsQuery.data.data).map(
                          ([key, value]) => (
                            <li key={key}>
                              <div
                                style={{ cursor: "pointer" }}
                                onClick={() => indicatorSelect(key)}
                              >
                                {convertFieldName(key)}
                              </div>
                            </li>
                          )
                        )} */}
                      {indicatorsList?.map((result: any) => (
                        <li key={result?.english}>
                          <div
                            style={{ cursor: "pointer" }}
                            onClick={() => indicatorSelect2(result)}
                          >
                            {result && convertFieldName(result?.[currentLang2])}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={style.boxBtn}>
                  <Link href={`/indicators` as "/"} className={style.boxBtn}>
                    <button>{t("box2Btn")}</button>
                  </Link>
                </div>
              </div>

              <DataSlider />
            </div>
          </div>
        </div>
      </div>
      <Posts />
      <Reports data={reports} isLoading={reportsQuery?.isLoading} />
    </>
  );
};

export default PortalHome;
