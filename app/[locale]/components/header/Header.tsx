"use client";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import style from "./Header.module.scss";
import Image from "next/image";
import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";
import { Link, useRouter } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import HeaderMobile from "./HeaderMobile";
import { AnimatePresence } from "framer-motion";
import ContactUs from "../contactUs/ContactUs";
import { useQuery } from "@tanstack/react-query";
import {
  customPublicRequest,
  publicRequest,
} from "@/app/[locale]/utils/requestMethods";
import {
  cleanUrlPath,
  convertFieldName,
  // cleanAndUniqueTitles,
  // cleanUrlPath,
  // convertFieldName,
  convertFieldNameRe,
} from "@/app/[locale]/utils/format";
import LocaleSwitcher from "../localeSwitch/LocaleSwitcher";
import { useLocale, useTranslations } from "next-intl";
import { IndicatorContext } from "../../context/IndicatorContext";

const Header = () => {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [results, setResults] = useState<any>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentLang, setCurrentLang] = useState<any>("englishName");
  const t = useTranslations("Header");

  const [indicatorState, setIndicatorState] = useContext<any>(IndicatorContext);

  const links = [
    {
      name: "Portal Home",
      path: "/",
    },
    {
      name: "Countries & Regions",
      path: "/countries",
    },
    {
      name: "Indicators",
      path: "/indicators",
    },
    {
      name: "About ADFI",
      path: "/about",
    },
  ];

  const moreLinks = [
    {
      name: "DFI Data Overview",
      path: "/data-overview",
    },
    {
      name: "Case Studies & Reports",
      path: "/caseStudies",
    },
    // {
    //   name: "FAQs",
    //   path: "/faqs",
    // },
    {
      name: "How-to Guide",
      path: "/how-to-guide",
    },
    // {
    //   name: "Metrics Directory",
    //   path: "/metrics",
    // },
  ];

  // References for each dropdown button and its respective dropdown menu
  const buttonRef1 = useRef<HTMLLIElement>(null);
  const dropdownRef1 = useRef<HTMLDivElement>(null);
  const buttonRef2 = useRef<HTMLLIElement>(null);
  const dropdownRef2 = useRef<HTMLDivElement>(null);

  // Toggle dropdown visibility
  const handleMoreToggle = () => {
    setShowMore((prev) => !prev);
  };

  // Close dropdowns when clicking outside of them
  const handleClickOutside = (event: MouseEvent) => {
    if (
      buttonRef1.current &&
      !buttonRef1.current.contains(event.target as Node) &&
      dropdownRef1.current &&
      !dropdownRef1.current.contains(event.target as Node)
    ) {
      setShowMore(false);
    }
    if (
      buttonRef2.current &&
      !buttonRef2.current.contains(event.target as Node) &&
      dropdownRef2.current &&
      !dropdownRef2.current.contains(event.target as Node)
    ) {
      setShowLangs(false);
    }
  };

  // Add event listener when the component mounts
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleClose = () => {
    setShowModal(false);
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

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  //const endpoint = `jsonapi/node/database_reports`;

  const countriesQuery = useQuery({
    queryKey: ["h_countries", searchQuery.length >= 1],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/countries-names/wildcard/search?query=${searchQuery}`
      ).then((res: any) => {
        return res?.data;
      }),
  });
  // searchQuery && countriesQuery
  //   ? console.log("countriess", countriesQuery?.data)
  //   : "";

  const indicatorsQuery = useQuery({
    queryKey: ["h_indicators", searchQuery],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/indicator/wildcard/search?query=${searchQuery}`
      ).then((res: any) => {
        return res?.data;
      }),
  });
  // searchQuery && countriesQuery
  //   ? console.log("indicators", indicatorsQuery?.data)
  //   : "";

  // Debounce the search query
  const debouncedQuery = useDebounce(searchQuery, 400);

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
        //const filteredCountries = filterCountries(countriesData);

        // console.log("indicators data", indicatorsData);

        // const countriesWithType =
        //   filteredCountries?.map((countryName: any) => ({
        //     name: countryName,
        //     type: "country",
        //   })) || [];

        const indicatorsWithType =
          indicatorsData?.map((item: any) => ({
            ...item,
            type: "indicator",
          })) || [];

        // Combine the arrays
        const combinedResults = [...countriesData, ...indicatorsWithType];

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

  const router = useRouter();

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
    router.push(`/country/${country}` as "/country/:slug");
    console.log("country", country);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {showModal && <ContactUs handleClose={handleClose} />}
      </AnimatePresence>
      <header className={style.container}>
        <div className={style.content}>
          <div className={style.navLinks}>
            <div className="flex items-center">
              <a
                href="https://www.afdb.org/en"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src={OtherLogo} alt="Logo" />
              </a>

              <div className={style.line}></div>
              <a
                href="http://www.adfi.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src={adfiLogo} alt="Logo" />
              </a>
            </div>
            <div className={style.line}></div>
            <nav aria-label="Main Navigation">
              <ul className={`flex`}>
                {links.map((link: any, i) => (
                  <li key={link.path} className={style.navList}>
                    <Link
                      href={link.path}
                      aria-current={pathname === link.path ? "page" : undefined}
                      passHref
                    >
                      {/* {link.name} */}
                      {t(`navLinks.${i}.name`)}
                    </Link>
                  </li>
                ))}
                <li
                  className="flex items-center cursor-pointer"
                  onClick={handleMoreToggle}
                  ref={buttonRef1}
                >
                  {t("more")}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="ml-1"
                  >
                    <path
                      d="M9.96 4.47498L6.7 7.73498C6.315 8.11998 5.685 8.11998 5.3 7.73498L2.04 4.47498"
                      stroke="white"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {showMore && (
                    <div
                      ref={dropdownRef1}
                      className={`${style.dropDownMore}
                      animate__animated animate__fadeIn animate__faster`}
                    >
                      <ul>
                        {moreLinks.map((link, i) => (
                          <li key={link.path}>
                            <Link
                              href={link.path as "/"}
                              aria-current={
                                pathname === link.path ? "page" : undefined
                              }
                              passHref
                            >
                              {t(`moreLinks.${i}.name`)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              </ul>
            </nav>
          </div>
          <div className={style.navLinks}>
            <div className={style.searchBox}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_9401_9332)">
                  <path
                    d="M14.6667 14.6666L13.3334 13.3333M7.66671 14C8.49841 14 9.32197 13.8362 10.0904 13.5179C10.8588 13.1996 11.5569 12.7331 12.1451 12.145C12.7332 11.5569 13.1997 10.8587 13.5179 10.0903C13.8362 9.32191 14 8.49835 14 7.66665C14 6.83494 13.8362 6.01138 13.5179 5.24298C13.1997 4.47459 12.7332 3.77641 12.1451 3.1883C11.5569 2.6002 10.8588 2.13369 10.0904 1.81541C9.32197 1.49713 8.49841 1.33331 7.66671 1.33331C5.987 1.33331 4.37609 2.00057 3.18836 3.1883C2.00063 4.37603 1.33337 5.98694 1.33337 7.66665C1.33337 9.34635 2.00063 10.9573 3.18836 12.145C4.37609 13.3327 5.987 14 7.66671 14Z"
                    stroke="white"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_9401_9332">
                    <rect width="16" height="16" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <input
                type="text"
                placeholder={t("search")}
                aria-label="Search"
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ fontWeight: "300" }}
              />
              {searchQuery && searchQuery.length > 0 && (
                <div className={style.searchDrop}>
                  {countriesQuery.isLoading || indicatorsQuery.isLoading ? (
                    <div className="p-2 text-black">Loading...</div>
                  ) : results.length > 0 ? (
                    <>
                      {results.map((result: any, index: any) => (
                        // <Link
                        //   href={
                        //     result.type === "country"
                        //       ? (`/country/${result.name}` as "/country/:slug")
                        //       : (`/indicator/${encodeURIComponent(
                        //           result.indicatorName
                        //         )}` as "/indicator/:slug")
                        //   }
                        //   key={`${result.type}-${
                        //     result.name || result.indicatorName
                        //   }-${index}`}
                        //   className={style.result}
                        // >
                        <div
                          onClick={
                            result.type === "country" ||
                            result.type === "region"
                              ? () => handleCountry(result?.englishName)
                              : () => handleIndicator(result?.indicatorName)
                          }
                          key={`${result.type}-${
                            result.englishName || result.indicatorName
                          }-${index}`}
                          className={style.result}
                        >
                          <p style={{ color: "#000", fontWeight: "300" }}>
                            {result?.indicatorName
                              ? convertFieldNameRe(result?.indicatorName)
                              : result?.[currentLang]}
                          </p>
                          <div className={style.resTag}>
                            <p>{result.type}</p>
                          </div>
                        </div>
                        // </Link>
                      ))}
                    </>
                  ) : results.length === 0 ? (
                    <div className="p-2" style={{ color: "#000" }}>
                      No results found
                    </div>
                  ) : null}
                </div>
              )}
            </div>
            <nav aria-label="More Navigation">
              <ul className="flex">
                <li className=" flex items-center cursor-pointer mr-6 ml-10">
                  {" "}
                  <LocaleSwitcher />
                </li>

                <li
                  className="flex items-center cursor-pointer "
                  onClick={() => setShowModal(true)}
                >
                  <a>{t(`contact`)}</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <HeaderMobile />
      </header>
    </>
  );
};

export default Header;
