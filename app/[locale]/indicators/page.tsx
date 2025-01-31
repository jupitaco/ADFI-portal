"use client";
import React, { use, useContext, useEffect, useRef, useState } from "react";
import style from "./Indicators.module.scss";
//import Link from "next/link";
import {
  capitalizeFirstLetter,
  cleanUrlPath,
  convertFieldName,
  decodeFromUrl,
  encodeToUrl,
} from "../utils/format";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import { CircularProgress } from "@mui/material";
import { IndicatorContext } from "../context/IndicatorContext";
import { useRouter } from "@/i18n/routing";
import ShowScroll from "../components/ShowScroll2";
import { useLocale, useTranslations } from "next-intl";

const Indicators = () => {
  const router = useRouter();

  const [currentView, setCurrentView] = useState("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentLang, setCurrentLang] = useState("english");
  const t = useTranslations("Indicators");
  const g = useTranslations("General");
  const c = useTranslations("SingleCountry");
  //const [results, setResults] = useState<any>([]);

  const [indicatorState, setIndicatorState] = useContext<any>(IndicatorContext);
  typeof window !== "undefined"
    ? localStorage.removeItem("selectedIndicator")
    : null;

  // ORDER OF INDICATORS
  // Financial
  // Digital
  // Policy
  // Msme
  // Socio economic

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
  //console.log("data", indQuery?.data?.socio_economic_overview);

  const indicatorSelect = (indicator: any) => {
    // setIndicatorState({
    //   ...indicatorState,
    //   title: convertFieldName(indicator).replace(/\//g, "_"),
    // });
    //localStorage.setItem("currentIndicator", convertFieldName(indicator));
    //console.log("indicator ><", indicator);
    localStorage.setItem("currentIndicator", JSON.stringify(indicator));
    // router.push(
    //   `/indicator/${
    //     indicator?.english &&
    //     cleanUrlPath(convertFieldName(indicator?.english).replace(/\//g, "_"))
    //   }` as "/indicator/:slug"
    // );
    const url = encodeToUrl(indicator?.english);
    router.push(`/indicator/${url}` as "/indicator/:slug");
    //alert(encodeToUrl(indicator?.english));
  };
  const indicatorSelect2 = (indicator: any) => {
    // console.log("indicator ><", indicator);
    setSearchQuery("");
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

  const searchIndicatorQuery = useQuery({
    queryKey: ["indicatorsSearch", searchQuery.length],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/indicator/wildcard/search?query=${searchQuery}`
      ).then((res: any) => {
        return res?.data;
      }),
    enabled: searchQuery.length >= 3,
  });

  // searchQuery.length >= 3 &&
  // console.log("searchIndicatorQuery", searchIndicatorQuery?.data);

  const locale = useLocale();

  useEffect(() => {
    if (locale === "en") {
      setCurrentLang("english");
    } else if (locale === "fr") {
      setCurrentLang("french");
    } else if (locale === "pt") {
      setCurrentLang("portuguese");
    }
  }, [locale]);

  const tr = useTranslations("General");
  const [showScroll, setShowScroll] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const containerDiv: HTMLElement = document.getElementById(
  //     "targetDiv"
  //   ) as HTMLElement;
  //   console.log("containerDiv", containerDiv);

  //   // Type the event handler function
  //   if (containerDiv) {
  //     const handleScroll = (setShowScroll: (show: boolean) => void): void => {
  //       containerDiv.addEventListener("scroll", function () {
  //         let scrollTop: number = containerDiv.scrollTop;
  //         if (scrollTop > 700) {
  //           setShowScroll(true);
  //         } else {
  //           setShowScroll(false);
  //         }
  //       });
  //     };
  //     handleScroll(setShowScroll);
  //   }
  // }, []);

  useEffect(() => {
    const containerDiv = containerRef.current;
    //console.log("containerDiv", containerDiv);

    if (!containerDiv) {
      console.error("Container ref not initialized");
      return;
    }

    const handleScroll = () => {
      let scrollTop = containerDiv.scrollTop;
      if (scrollTop > 1000) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };

    containerDiv.addEventListener("scroll", handleScroll);

    return () => containerDiv.removeEventListener("scroll", handleScroll);
  }, [indQuery, searchQuery.length]);

  const encoded = encodeToUrl("Financial exclusion & rate (%)");
  console.log("encoded <>", encoded);
  const decoded = decodeFromUrl(encoded);
  console.log("decoded ><", decoded);

  return (
    <div className={style.container}>
      {indQuery.isLoading ? (
        <div className={style.loadingBx}>
          <CircularProgress color="inherit" size="50px" />
          <p className="mt-4">{g("load")}</p>
        </div>
      ) : (
        <div className={style.content}>
          <div className={style.top}>
            <h1>{t("title")}</h1>
            <p className="text-gray-600 mb-8">{t("subtitle")}</p>
            <div className={style.filters}>
              <div className={style.tabs}>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("All")}
                >
                  {c("all")}
                </div>

                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Financial")}
                >
                  {c("fin")}
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Digital")}
                >
                  {c("dig")}
                </div>

                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Policy")}
                >
                  {c("pol")}
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Development")}
                >
                  {c("msm")}
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Socio-economic")}
                >
                  {c("socio")}
                </div>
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
          </div>
          <ShowScroll />

          {searchQuery.length < 3 ? (
            <div className={style.indicatorsContent} ref={containerRef}>
              {showScroll && (
                <a className={style.scrollBtn} href="#finTop">
                  <button>
                    <svg
                      className="mr-1"
                      width="10"
                      height="12"
                      viewBox="0 0 10 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.5409 4.58234L5.00006 1.0415L1.45923 4.58234M5.00006 10.9582V1.14067"
                        stroke="#367347"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>

                    {tr("topBtn")}
                  </button>
                </a>
              )}
              {(currentView === "All" || currentView === "Financial") && (
                <div className={style.indicatorGroup} id="finTop">
                  <h4> {c("fin")}</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {indQuery?.data?.financial_inclusion &&
                      indQuery?.data?.financial_inclusion.map((indi: any) => (
                        <div
                          key={indi?.english}
                          onClick={() => indicatorSelect(indi)}
                        >
                          <p>{indi && convertFieldName(indi?.[currentLang])}</p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {(currentView === "All" || currentView === "Digital") && (
                <div className={style.indicatorGroup}>
                  <h4>{c("dig")}</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {indQuery?.data?.digital_infrastructure &&
                      indQuery?.data?.digital_infrastructure.map(
                        (indi: any) => (
                          <div
                            key={indi?.english}
                            onClick={() => indicatorSelect(indi)}
                          >
                            <p>
                              {indi && convertFieldName(indi?.[currentLang])}
                            </p>
                          </div>
                        )
                      )}
                  </div>
                </div>
              )}

              {(currentView === "All" || currentView === "Policy") && (
                <div className={style.indicatorGroup}>
                  <h4>{c("pol")}</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {indQuery?.data?.policy_and_regulation &&
                      indQuery?.data?.policy_and_regulation.map((indi: any) => (
                        <div
                          key={indi?.english}
                          onClick={() => indicatorSelect(indi)}
                        >
                          <p>{indi && convertFieldName(indi?.[currentLang])}</p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {(currentView === "All" || currentView === "Development") && (
                <div className={style.indicatorGroup}>
                  <h4>{c("msm")}</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {indQuery?.data?.msme_development &&
                      indQuery?.data?.msme_development.map((indi: any) => (
                        <div
                          key={indi?.english}
                          onClick={() => indicatorSelect(indi)}
                        >
                          <p>{indi && convertFieldName(indi?.[currentLang])}</p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {(currentView === "All" || currentView === "Socio-economic") && (
                <div className={style.indicatorGroup}>
                  <h4>{c("socio")}</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {indQuery?.data?.socio_economic_overview &&
                      indQuery?.data?.socio_economic_overview.map(
                        (indi: any) => (
                          <div
                            key={indi?.english}
                            onClick={() => indicatorSelect(indi)}
                          >
                            <p>
                              {indi && convertFieldName(indi?.[currentLang])}
                            </p>
                          </div>
                        )
                      )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={style.indicatorGroup}>
              <div className={style.indicators}>
                {searchIndicatorQuery?.data?.length >= 1 &&
                  searchIndicatorQuery?.data?.map((indi: any) => (
                    <div
                      key={indi?.indicatorName}
                      onClick={() => indicatorSelect2(indi)}
                    >
                      <p>
                        {locale === "en"
                          ? convertFieldName(indi?.translations.en)
                          : locale === "fr"
                          ? convertFieldName(indi?.translations.fr)
                          : convertFieldName(indi?.translations.pt)}
                      </p>
                      {/* indi && convertFieldName(indi?.[currentLang]) */}
                    </div>
                  ))}
                {/* {searchIndicatorQuery?.data &&
                Object.keys(searchIndicatorQuery?.data).length !== 0 ? (
                  Object.entries(searchIndicatorQuery?.data).map(
                    ([key]: any) => (
                      <div key={key} onClick={() => indicatorSelect(key)}>
                        <p>
                          {key && capitalizeFirstLetter(convertFieldName(key))}
                        </p>
                      </div>
                    )
                  )
                ) : (
                  <p>No results found</p>
                )} */}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Indicators;
