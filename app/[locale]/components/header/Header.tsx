"use client";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import style from "./Header.module.scss";
import Image from "next/image";

import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";
import { getPathname, Link, routing, useRouter } from "@/i18n/routing";
import { useParams, usePathname } from "next/navigation";
import HeaderMobile from "./HeaderMobile";
import { AnimatePresence } from "framer-motion";
import ContactUs from "../contactUs/ContactUs";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "@/app/[locale]/utils/requestMethods";
import {
  cleanAndUniqueTitles,
  cleanUrlPath,
} from "@/app/[locale]/utils/format";
import LocaleSwitcher from "../localeSwitch/LocaleSwitcher";
import { useMessages, useTranslations } from "next-intl";
//import LocaleSwitcher from "../localeSwitch/LocaleSwitcher";
//import { useTranslations } from "next-intl";

const Header = () => {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [results, setResults] = useState<SearchResult[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [currentLanguage, setCurrentLanguage] = useState<string>("English");
  const t = useTranslations("Header");

  //console.log(t("navLinks"), "navlinks");

  //const t = useTranslations("Header");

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

  const currentPath = usePathname();
  const router = useRouter();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  const handleLangSwitch = (lang: string, prefix: string) => {
    setCurrentLanguage(lang);

    // const pathSegments = currentPath.split("/"); // Split URL by slashes

    // // Replace the first segment if it matches a language (en, fr, pt)
    // if (["en", "fr", "pt"].includes(pathSegments[1])) {
    //   pathSegments[1] = prefix; // Replace with the new language
    // } else {
    //   pathSegments.splice(1, 0, prefix); // Insert new language if none exists
    // }

    // const newPath = pathSegments.join("/"); // Rebuild the URL
    // //router.push(newPath);
    // router.push(newPath as (typeof router.push.arguments)[0]);

    //const currentPath = router.asPath; // Get the current URL path
    const pathSegments = currentPath.split("/").filter(Boolean); // Split URL by slashes and remove empty segments

    // Ensure the first segment is a valid locale
    if (["en", "fr", "pt"].includes(pathSegments[0])) {
      pathSegments[0] = prefix; // Replace the existing locale
    } else {
      pathSegments.unshift(prefix); // Add the new locale at the beginning
    }

    const newPath = "/" + pathSegments.join("/"); // Rebuild the URL
    //router.push(newPath);
    router.push(newPath as (typeof router.push.arguments)[0]);
    // startTransition(() => {
    //   router.replace(
    //     // @ts-expect-error -- TypeScript will validate that only known `params`
    //     // are used in combination with a given `pathname`. Since the two will
    //     // always match for the current route, we can skip runtime checks.
    //     { pathname, params },
    //     { locale: prefix }
    //   );
    // });
  };
  // References for each dropdown button and its respective dropdown menu
  const buttonRef1 = useRef<HTMLLIElement>(null);
  const dropdownRef1 = useRef<HTMLDivElement>(null);
  const buttonRef2 = useRef<HTMLLIElement>(null);
  const dropdownRef2 = useRef<HTMLDivElement>(null);

  // Toggle dropdown visibility
  const handleMoreToggle = () => {
    setShowMore((prev) => !prev);
  };

  const handleLangToggle = () => {
    setShowLangs((prev) => !prev);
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

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  //const endpoint = `jsonapi/node/database_reports`;
  const countriesEndpoint = `${baseUrl}/jsonapi/node/all_countries?page[limit]=999`;
  const indicatorsEndpoint = `${baseUrl}/jsonapi/node/indicators_and_metrics?page[limit]=999`;

  const fetchAllPages = async (path: string): Promise<any[]> => {
    let results: any = [];
    let nextUrl = `${path}?page[limit]=999`;

    while (nextUrl) {
      const response = await fetch(nextUrl);
      const data: any = await response.json();
      results = [...results, ...data.data];
      nextUrl = data.links?.next?.href;
    }
    //console.log("results ><", results);

    return results;
  };

  const countriesQuery = useQuery({
    queryKey: ["h_countries"],
    queryFn: async () =>
      await publicRequest(`jsonapi/node/all_countries?page[limit]=999`).then(
        (res: any) => {
          return res?.data;
        }
      ),
  });
  //console.log("country Query", countriesQuery?.data);

  const indicatorsQuery = useQuery({
    queryKey: ["h_indicators"],
    queryFn: async () =>
      await publicRequest(
        `jsonapi/node/indicators_and_metrics?page[limit]=999`
      ).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("indi Query ?", indicatorsQuery?.data);

  // Debounce the search query
  const debouncedQuery = useDebounce(searchQuery, 400);

  // Memoize the fetch function
  const fetchResults = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery) {
        setResults([]);
        return;
      }
      // console.log("searchQuery", searchQuery);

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

                  //onClick={toggleDropdown}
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
                      // {style.dropDownMore}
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
                              {/* {link.name} */}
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
              {searchQuery && (
                <div className={style.searchDrop}>
                  {countriesQuery.isLoading || indicatorsQuery.isLoading ? (
                    <div className="p-2 text-black">Loading...</div>
                  ) : results.length > 0 ? (
                    <>
                      {results.map((result, index) => (
                        <Link
                          href={
                            result.type === "country"
                              ? (`/country/${cleanUrlPath(
                                  result.title
                                )}` as "/country/:slug")
                              : (`/indicator/${encodeURIComponent(
                                  cleanUrlPath(result.title)
                                )}` as "/indicator/:slug")
                          }
                          key={`${result.type}-${result.title}-${index}`}
                          className={style.result}
                        >
                          <p style={{ color: "#000", fontWeight: "300" }}>
                            {result.title}
                          </p>
                          <div className={style.resTag}>
                            <p>{result.type}</p>
                          </div>
                        </Link>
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

                {/* <li
                  className="flex items-center cursor-pointer mr-6 ml-10"
                 
                  onClick={handleLangToggle}
                  ref={buttonRef2}
                >
                  {currentLanguage}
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
                  {showLangs && (
                    <div
                      ref={dropdownRef2}
                      className={`${style.dropDownLang}
                      animate__animated animate__fadeIn animate__faster`}
                     
                    >
                      <ul>
                      
                        <li onClick={() => handleLangSwitch("English", "en")}>
                          English
                        </li>
                        <li onClick={() => handleLangSwitch("French", "fr")}>
                          French
                        </li>
                        <li
                          onClick={() => handleLangSwitch("Portuguese", "pt")}
                        >
                          Portuguese
                        </li>
                      </ul>
                    </div>
                  )}
                </li> */}
                <li
                  className="flex items-center cursor-pointer "
                  onClick={() => setShowModal(true)}
                >
                  <a
                  // href="mailto:adfi@afdb.org"
                  // rel="noopener noreferrer"
                  // aria-current={pathname === "/contact" ? "page" : undefined}
                  //passHref
                  >
                    {t(`contact`)}
                  </a>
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
