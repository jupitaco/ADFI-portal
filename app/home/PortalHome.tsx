"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Slider from "react-slick";

//import MapOne from "../components/charts/MapOne";
import style from "./PortalHome.module.scss";
//import Lines from "./assets/lines.svg";
import Image from "next/image";
import Reports from "../widgets/reports/Reports";

import Chart1 from "./assets/chart1.png";
import Chart2 from "./assets/chart2.png";
import LeftOff from "./assets/leftoff.svg";
import LeftOn from "./assets/lefton.svg";
import RightOn from "./assets/righton.svg";
import Posts from "../widgets/posts/Posts";
import SearchBox from "./SearchBox";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import {
  cleanAndUniqueTitles,
  cleanUrlPath,
  convertFieldName,
} from "../utils/format";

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

const PortalHome = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [placeText, setPlaceText] = useState(
    "Search and compare indicators across Africa, between countries, and more"
  );
  const [focusOn, setFocusOn] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [countriesList, setCountriesList] = useState<any>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [reports, setReports] = useState<any>();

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
    setPlaceText(
      "Search and compare indicators across Africa, between countries, and more"
    );
    setFocusOn(false);
  };

  // func
  // Debounce the search query
  const debouncedQuery = useDebounce(searchQuery, 400);

  const countriesEndpoint = "/jsonapi/node/all_countries?page[limit]=999";
  const indicatorsEndpoint =
    "/jsonapi/node/indicators_and_metrics?page[limit]=999";

  const countriesQuery = useQuery({
    queryKey: ["countries"],
    queryFn: async () =>
      await publicRequest.get(countriesEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("countriesQuery", countriesQuery);

  const indicatorsQuery = useQuery({
    queryKey: ["indicators"],
    queryFn: async () =>
      await publicRequest.get(indicatorsEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("indicatorsQuery", indicatorsQuery);

  // Memoize the fetch function
  const fetchResults = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery) {
        setResults([]);
        return;
      }
      console.log("searchQuery", searchQuery);

      try {
        const countriesData: JsonApiResponse = await countriesQuery?.data;
        const indicatorsData: JsonApiResponse = await indicatorsQuery?.data;

        const combinedResults: SearchResult[] = [
          ...cleanAndUniqueTitles(countriesData, "country"),
          ...cleanAndUniqueTitles(indicatorsData, "indicator"),
        ]
          .filter((item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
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
    [countriesQuery?.data, indicatorsQuery?.data]
  );

  // Effect that triggers on debounced query changes
  useEffect(() => {
    fetchResults(debouncedQuery);
  }, [debouncedQuery, fetchResults]);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const allCountriesEndpoint = `${baseUrl}jsonapi/node/all_countries`;
  const fetchAllPages = async (path: string): Promise<any[]> => {
    let results: any = [];
    let nextUrl = `${path}?page[limit]=999`;

    while (nextUrl) {
      const response = await fetch(nextUrl);
      const data: any = await response.json();
      results = [...results, ...data.data];
      nextUrl = data.links?.next?.href;
    }
    //console.log("results", results);

    return results;
  };

  const allCountriesQuery = useQuery({
    queryKey: ["a_countries"],
    queryFn: async () =>
      await fetchAllPages(allCountriesEndpoint).then((res: any) => {
        return res;
      }),
  });
  //console.log("country ><> Query", allCountriesQuery.data);

  // const fetchAllAndCleanCountries = async () => {
  //   try {
  //     setIsLoading(true);
  //     const data = countriesQuery?.data && countriesQuery.data;
  //     console.log("data", data);

  //     const cleanedTitles = data
  //       .map((item: any) => item.attributes.title.trim())
  //       .filter(
  //         (value: any, index: any, self: any) => self.indexOf(value) === index
  //       )
  //       .sort();

  //     setCountriesList(cleanedTitles);
  //   } catch (error) {
  //     console.error("Error fetching titles:", error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchAllAndCleanCountries();
  // }, [countriesQuery?.data]);

  const reportsQuery = useQuery({
    queryKey: ["caseStudies"],
    queryFn: async () =>
      await customPublicRequest
        // .get(`jsonapi/node/database_reports`)
        .get(`drupalconnection/reports/fetch-all`)
        .then((res: any) => {
          return res;
        }),
  });
  console.log("reports", reportsQuery);

  useEffect(() => {
    setReports(reportsQuery?.data?.data);
  }, [reportsQuery?.data]);

  const allIndicatorsQuery = useQuery({
    queryKey: ["a_indicators"],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `drupalconnection/indicators/fetch-first-indicators?title="Algeria"`
        )
        .then((res: any) => {
          return res;
        }),
  });
  //console.log("all indicators", allIndicatorsQuery?.data?.data);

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
                <h1>Explore Africa Financial Inclusion Data Portal</h1>
                <p className="mt-2">
                  Find country and regional data on indicators related to
                  digital financial inclusion in Africa
                </p>
              </div>

              <div
                className={
                  focusOn
                    ? style.searchBox + " " + style.searchBoxActive
                    : style.searchBox
                }
              >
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
                  placeholder={placeText}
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
                        {results.map((result, index) => (
                          <Link
                            href={
                              result.type === "country"
                                ? `/country/${cleanUrlPath(result.title)}`
                                : `/indicator/${encodeURIComponent(
                                    cleanUrlPath(result.title)
                                  )}`
                            }
                            key={`${result.type}-${result.title}-${index}`}
                            className={style.result}
                          >
                            <p>{result.title}</p>
                            <div className={style.resTag}>
                              <p>{result.type}</p>
                            </div>
                          </Link>
                        ))}
                      </>
                    ) : results.length === 0 ? (
                      <div className="p-2">No results found</div>
                    ) : null}
                  </div>
                )}
              </div>

              <div className={style.exploreOther}>
                <p className="mt-7">
                  Explore data by
                  <Link href="/countries">
                    {" "}
                    <span>Country/Region</span>
                  </Link>{" "}
                  or
                  <Link href="/indicators">
                    {" "}
                    <span>Indicator</span>
                  </Link>
                </p>
              </div>
            </div>
            <div className={style.exploreBoxes}>
              <div className={style.exploreBox}>
                <div className={style.eBox}>
                  <div className={style.boxTop}>
                    <p>Countries and Regions</p>
                  </div>
                  <div className={style.boxBody}>
                    <ul className={style.countries}>
                      {allCountriesQuery?.isLoading && (
                        <div className={style.loader}>Loading...</div>
                      )}
                      {allCountriesQuery?.data &&
                        allCountriesQuery.data.map((result: any) => (
                          <li key={result?.attributes?.title}>
                            <Link
                              href={`/country/${cleanUrlPath(
                                result?.attributes?.title
                              )}`}
                            >
                              {result?.attributes?.title}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                <Link href="/countries" className={style.boxBtn}>
                  <button>See all countries</button>
                </Link>
              </div>
              <div className={style.exploreBox}>
                <div className={style.eBox}>
                  <div className={style.boxTop}>
                    <p>What you can find in the ADFI Portal</p>
                  </div>
                  <div className={style.boxBody}>
                    <ul className={style.sources}>
                      {/* <li>Population size</li> */}
                      {allIndicatorsQuery?.isLoading && (
                        <div className={style.loader}>Loading...</div>
                      )}
                      {allIndicatorsQuery?.data?.data &&
                        Object.entries(allIndicatorsQuery.data.data).map(
                          ([key, value]) => (
                            <li key={key}>
                              <Link href={`/indicator/${cleanUrlPath(key)}`}>
                                {convertFieldName(key)}
                              </Link>
                              {/* {key} */}
                            </li>
                          )
                        )}
                    </ul>
                  </div>
                </div>

                <div className={style.boxBtn}>
                  <Link href="/indicators" className={style.boxBtn}>
                    <button>See all indicators</button>
                  </Link>
                </div>
              </div>
              <div className={style.exploreBox}>
                <div className={style.eBox}>
                  <div className={style.boxTop}>
                    <p>See the most searched indicators</p>
                    <div className={style.arrows}>
                      <Image
                        src={slideIndex !== 0 ? LeftOn : LeftOff}
                        alt="arrowleft"
                        //onClick={() => customSlider.slickPrev()}
                        onClick={() => customSlider.current?.slickPrev()}
                      />
                      <Image
                        src={RightOn}
                        alt="arrowright"
                        onClick={() => customSlider.current?.slickNext()}
                      />
                    </div>
                  </div>
                  <div className={style.boxBody}>
                    <Slider
                      {...slideSettings}
                      //ref={(slider) => {customSlider = slider}}
                      ref={customSlider}
                    >
                      <div className={style.singleIndicator}>
                        <Image src={Chart1} alt="chart1" />
                        <div className={style.indicatorTxt}>
                          <h3>Financial Inclusion Rate</h3>
                          <p>
                            The financial inclusion rate is the percentage of
                            people with access to essential financial services
                            like banking, credit, and digital payments.
                          </p>
                        </div>
                      </div>
                      <div className={style.singleIndicator}>
                        <Image src={Chart2} alt="chart2" />
                        <div className={style.indicatorTxt}>
                          <h3>Number of Female Adults</h3>
                          <p>
                            Female population between the ages 15 to 64.
                            Population is based on the de facto definition of
                            population, which counts all residents regardless of
                            legal status or citizenship.
                          </p>
                        </div>
                      </div>
                    </Slider>
                  </div>
                </div>

                <Link href="/indicators" className={style.boxBtn}>
                  <button>See data</button>
                </Link>
              </div>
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
