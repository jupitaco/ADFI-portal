"use client";
import React, { use, useContext, useEffect, useState } from "react";
import style from "./Indicators.module.scss";
//import Link from "next/link";
import {
  capitalizeFirstLetter,
  cleanUrlPath,
  convertFieldName,
} from "../utils/format";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import { CircularProgress } from "@mui/material";
import { IndicatorContext } from "../context/IndicatorContext";
import { useRouter } from "next/navigation";

const Indicators = () => {
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth", // for a smooth scrolling effect
      });
    };
    scrollToTop();
  }, []);

  const router = useRouter();

  const [currentView, setCurrentView] = useState("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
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

  const financialQuery = useQuery({
    queryKey: ["financial"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/financial_inclusion?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
    //enabled: !!socialQuery.data && !!digitalQuery.data,
  });
  const financialData = financialQuery?.data ? financialQuery?.data[0] : {};

  const digitalQuery = useQuery({
    queryKey: ["digital"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/digital_infrastructure?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  const digitalData = digitalQuery?.data ? digitalQuery?.data[0] : {};

  const policyQuery = useQuery({
    queryKey: ["policy_regulation"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/policy_and_regulation?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!financialQuery.data && !!digitalQuery.data,
  });
  const policyData = policyQuery?.data ? policyQuery?.data[0] : {};

  const paymentQuery = useQuery({
    queryKey: ["payment"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/payments?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
    //enabled: !!socialQuery.data && !!digitalQuery.data,
  });
  const paymentData = paymentQuery?.data ? paymentQuery?.data[0] : {};

  const msmeQuery = useQuery({
    queryKey: ["msme"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/msme_development?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!policyQuery.data,
  });
  const msmeData = msmeQuery?.data ? msmeQuery?.data[0] : {};

  const socialQuery = useQuery({
    queryKey: ["socio_economic_overview"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/socio_economic_overview?title=Algeria-2010`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!msmeQuery?.data,
  });
  //console.log("socialQuery", socialQuery?.data);
  const socialData = socialQuery?.data ? socialQuery?.data[0] : {};

  const indicatorSelect = (indicator: any) => {
    setIndicatorState({
      //...indicatorState,
      title: convertFieldName(indicator),
    });
    localStorage.setItem("currentIndicator", convertFieldName(indicator));
    router.push("/indicator/" + cleanUrlPath(convertFieldName(indicator)));
  };

  const searchIndicatorQuery = useQuery({
    queryKey: ["payment", searchQuery.length >= 3],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `/drupalconnection/indicators/all-groups/search/former/process-data?keyword=${searchQuery}&title=Africa`
        )
        .then((res: any) => {
          return res?.data;
        }),
  });

  // searchQuery.length >= 3 &&
  //   console.log("searchIndicatorQuery", searchIndicatorQuery?.data);

  const [showScroll, setShowScroll] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", function () {
      let scrollTop = window.scrollX || document.documentElement.scrollTop;
      if (scrollTop > 700) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    });
  }, []);

  return (
    <div className={style.container}>
      {digitalQuery.isLoading ? (
        <div className={style.loadingBx}>
          <CircularProgress color="inherit" size="50px" />
          <p className="mt-4">Data Loading...</p>
        </div>
      ) : (
        <div className={style.content}>
          <div className={style.top}>
            <h1>Indicators</h1>
            <p className="text-gray-600 mb-8">
              Browse the Africa Digital Financial Inclusion indicators to access
              available detailed data.
            </p>
            <div className={style.filters}>
              <div className={style.tabs}>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("All")}
                >
                  All
                </div>

                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Financial")}
                >
                  Financial inclusion
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Digital")}
                >
                  Digital Infrastructure
                </div>
                {/* <div
                  className={style.tab}
                  onClick={() => setCurrentView("Payments")}
                >
                  Payments
                </div> */}
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Policy")}
                >
                  Policy & Regulations
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Development")}
                >
                  MSME Development
                </div>
                <div
                  className={style.tab}
                  onClick={() => setCurrentView("Socio-economic")}
                >
                  Socio-Economic Overview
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
                  placeholder="Search for indicator..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
          {showScroll && (
            <a className={style.scrollBtn} href="#top">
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
                Back to top
              </button>
            </a>
          )}
          {searchQuery.length < 3 ? (
            <div className={style.indicatorsContent}>
              {(currentView === "All" || currentView === "Financial") && (
                <div className={style.indicatorGroup}>
                  <h4>Financial Inclusion</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {financialData &&
                      Object.entries(financialData)
                        .slice(1)
                        .map(([key]: any) => (
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )}
              {(currentView === "All" || currentView === "Digital") && (
                <div className={style.indicatorGroup}>
                  <h4>Digital Infrastructure</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {digitalData &&
                      Object.entries(digitalData)
                        .slice(1)
                        .map(([key]: any) => (
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )}

              {/* {(currentView === "All" || currentView === "Payments") && (
                <div className={style.indicatorGroup}>
                  <h4>Payments</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {paymentData &&
                      Object.entries(paymentData)
                        .slice(1)
                        .map(([key]: any) => (
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )} */}
              {(currentView === "All" || currentView === "Policy") && (
                <div className={style.indicatorGroup}>
                  <h4>Policy & Regulations</h4>

                  <div className={style.indicators}>
                    {policyData &&
                      Object.entries(policyData)
                        .slice(1)
                        .map(([key]: any) => (
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )}
              {(currentView === "All" || currentView === "Development") && (
                <div className={style.indicatorGroup}>
                  <h4>MSME Development</h4>
                  {/* <div className={style.subTabs}>
                  <div
                    className={style.subTab + " " + style.subTabActive}
                    //onClick={() => setCurrentView("Socio-economic")}
                  >
                    All
                  </div>
                  <div
                    className={style.subTab}
                    //onClick={() => setCurrentView("Socio-economic")}
                  >
                    Electricity coverage
                  </div>
                  <div
                    className={style.subTab}
                    //onClick={() => setCurrentView("Socio-economic")}
                  >
                    Identity
                  </div>
                </div> */}

                  <div className={style.indicators}>
                    {msmeData &&
                      Object.entries(msmeData)
                        .slice(1)
                        .map(([key]: any) => (
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )}
              {(currentView === "All" || currentView === "Socio-economic") && (
                <div className={style.indicatorGroup}>
                  <h4>Socio-Economic Overview</h4>
                  <div className={style.subTabs}></div>

                  <div className={style.indicators}>
                    {socialData &&
                      Object?.entries(socialData)
                        .slice(1)
                        .map(([key]: any) => (
                          // <Link
                          //   href={`/indicator/${cleanUrlPath(
                          //     convertFieldName(key)
                          //   )}`}
                          // >
                          //   <p>{convertFieldName(key)}</p>
                          // </Link>
                          <div key={key} onClick={() => indicatorSelect(key)}>
                            <p>{convertFieldName(key)}</p>
                          </div>
                        ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={style.indicatorGroup}>
              <div className={style.indicators}>
                {searchIndicatorQuery?.data &&
                Object.keys(searchIndicatorQuery?.data).length !== 0 ? (
                  Object.entries(searchIndicatorQuery?.data).map(
                    ([key]: any) => (
                      <div key={key} onClick={() => indicatorSelect(key)}>
                        <p>{capitalizeFirstLetter(convertFieldName(key))}</p>
                      </div>
                    )
                  )
                ) : (
                  <p>No results found</p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Indicators;
