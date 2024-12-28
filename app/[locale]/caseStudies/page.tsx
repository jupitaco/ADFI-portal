"use client";
import React, { useEffect, useRef, useState } from "react";
import style from "@/app/[locale]/Generic.module.scss";
import Image from "next/image";

import heroImg from "./assets/case.png";
import Empty from "./assets/empty.png";
//import { SelectFilter } from "./FilterSelect";
import Dropdown from "./Dropdown";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import { format, set } from "date-fns";
import download from "./assets/download.svg";
import { useTranslations } from "next-intl";

const CaseStudies = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentDrop, setCurrentDrop] = useState<string>("");
  const [actualDrop, setActualDrop] = useState<string>("");
  const [currentOption, setCurrentOption] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [type, setType] = useState("");
  const [publisher, setPublisher] = useState("");
  const [sector, setSector] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [filterEndpoint, setFilterEndpoint] = useState("");
  const [showMore, setShowMore] = useState(false);
  const t = useTranslations("Case studies");
  const tr = useTranslations("General");

  const endpoint = `drupalconnection/reports/fetch-all`;

  useEffect(() => {
    if (actualDrop === "Type") {
      setCurrentOption(type);
    } else if (actualDrop === "Publisher") {
      setCurrentOption(publisher);
    } else if (actualDrop === "Sector") {
      setCurrentOption(sector);
    } else if (actualDrop === "Date Range") {
      setCurrentOption(dateRange);
    }
    //console.log("currrent drop", actualDrop);
  }, [type, publisher, sector, dateRange, actualDrop]);

  useEffect(() => {
    setFilterEndpoint(
      `drupalconnection/reports/fetch-all/and-filter?field_${actualDrop.toLowerCase()}=
  ${currentOption.trim().toLowerCase()}`
    );
  }, [actualDrop, currentOption]);
  //const filterEndpoint = ``;

  const reportsQuery = useQuery({
    queryKey: ["caseStudies"],
    queryFn: async () =>
      await customPublicRequest.get(endpoint).then((res: any) => {
        return res.data;
      }),
  });
  //console.log("case studies", reportsQuery?.data);

  const reportsData = reportsQuery?.data
    ? Object.values(reportsQuery?.data)
    : [];
  const ITEMS_PER_LOAD = 8; // Number of items to load each time
  const [results, setResults] = useState<any>();
  console.log("results >>", results);

  const [currentIndex, setCurrentIndex] = useState(ITEMS_PER_LOAD);
  const loadMore = () => {
    // Calculate the next index
    const nextIndex = currentIndex + ITEMS_PER_LOAD;
    // Update the results state with more items
    setResults((prevResults: any) => [
      ...prevResults,
      ...reportsData.slice(currentIndex, nextIndex),
    ]);
    // Update the current index
    setCurrentIndex(nextIndex);
    console.log("index", currentIndex);
  };

  console.log("current option", currentOption);

  //const siteUrl: any = process.env.NEXT_PUBLIC_BASE_URL;
  const siteUrl: any = "https://adfiportal.online";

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

  // filter query

  const filterQuery = useQuery({
    queryKey: ["caseStudiesFilter", currentOption, actualDrop],
    queryFn: async () =>
      await customPublicRequest.get(filterEndpoint).then((res: any) => {
        return res.data;
      }),
  });
  //filterQuery?.data && console.log("case studies filter", filterQuery?.data);
  //const filterData = filterQuery?.data ? Object.values(filterQuery?.data) : [];

  useEffect(() => {
    setShowMore(false);
    if (actualDrop && currentOption) {
      setIsLoading(true);
      const filterData = filterQuery?.data?.data;
      console.log("filterData <<", filterQuery?.data?.data);
      if (filterData?.length > currentIndex) {
        setShowMore(true);
      }
      filterQuery?.data && setResults(filterData?.slice(0, ITEMS_PER_LOAD));
      setIsLoading(false);
    }
  }, [filterQuery?.data, actualDrop, currentOption]);

  const searchEndpoint = `drupalconnection/reports/title/search?titleKeyword=${searchTerm}`;
  const searchQuery = useQuery({
    queryKey: ["caseStudiesSearch", searchTerm.length >= 3],
    queryFn: async () =>
      await customPublicRequest.get(searchEndpoint).then((res: any) => {
        return res.data;
      }),
  });

  console.log("search query", searchQuery?.data);

  useEffect(() => {
    setShowMore(false);
    if (searchTerm.length >= 3) {
      const filterData = searchQuery?.data?.data;
      console.log("filterData <<", searchQuery?.data?.data);
      searchQuery?.data && setResults(filterData?.slice(0, ITEMS_PER_LOAD));
      if (filterData?.length > currentIndex) {
        setShowMore(true);
      }
    } else {
      reportsQuery?.data && setResults(reportsData.slice(0, ITEMS_PER_LOAD));
      if (reportsData.length > currentIndex) {
        setShowMore(true);
      }
    }
  }, [reportsQuery?.data, searchTerm]);

  return (
    <>
      <div className={style.container} onClick={() => setCurrentDrop("")}>
        <div className={style.hero} id="top">
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtC}>
                <h2>{t("title")}</h2>
                <p>
                  {t("subtitle")}
                  <span>
                    <a
                      target="_blank"
                      href="https://www.adfi.org/news-resources/publications"
                    >
                      {" "}
                      {t("here")}
                    </a>
                  </span>
                  .
                </p>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={heroImg} alt="Case studies & reports" />
            </div>
          </div>
        </div>
        <div className={style.content}>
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

                {tr("topBtn")}
              </button>
            </a>
          )}

          <div className={style.filters}>
            <div className={style.filtersBox}>
              <div className={style.filter}>
                <Dropdown
                  value="Type"
                  options={["Reports", "Case Studies", "Guides"]}
                  content="Regular"
                  option={type}
                  setOption={setType}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                />
              </div>
              <div className={style.filter}>
                <Dropdown
                  option={publisher}
                  setOption={setPublisher}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                  value="Publisher"
                  options={[
                    "AFDB",
                    "AFDB and African Export-Impo",
                    "AfricaNenda",
                    "World Bank",
                    "GSMA",
                    "UNDP",
                    "IFC",
                    "Mckinsey & Company",
                    "Better than Cash",
                  ]}
                  content="Multi"
                />
              </div>
              <div className={style.filter}>
                <Dropdown
                  option={sector}
                  setOption={setSector}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                  value="Sector"
                  options={[
                    "Digital Financial Infrastructure",
                    "Agriculture",
                    "Cybersecurity",
                    "African Development Bank Group Publication",
                  ]}
                  content="Multi"
                />
              </div>
              <div className={style.filter}>
                <Dropdown
                  option={dateRange}
                  setOption={setDateRange}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                  value="Date range"
                  options={[
                    "This month",
                    "Last month",
                    "Last year",
                    "Last 3 years",
                    "Last 5 years",
                    "Older than 5 years",
                  ]}
                  content="Regular"
                />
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
                placeholder="Search "
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          {reportsQuery?.isLoading || filterQuery?.isLoading || isLoading ? (
            <div className={style.reports}>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
            </div>
          ) : (
            <div className={style.reports}>
              {results?.length >= 1 &&
                results?.map((report: any, index: any) => (
                  <div className={style.report} key={index}>
                    <div className={style.date}>
                      {/* <p>{formatDate(report?.attributes?.created)}</p> */}
                      <p>
                        {report?.attributes?.field_publication_date &&
                          format(
                            new Date(report.attributes.field_publication_date),
                            "dd MMM yyyy"
                          )}
                      </p>
                    </div>
                    <div className={style.imgBox}>
                      <Image
                        width={100}
                        height={100}
                        src={
                          report?.attributes?.field_image?.attributes?.uri?.url
                            ? siteUrl +
                              report?.attributes?.field_image?.attributes?.uri
                                ?.url
                            : Empty
                        }
                        alt="report"
                      />
                      {/* <Image src={Empty} alt="report" /> */}
                      <div className={style.reTag}>
                        <p>{report?.attributes?.field_type || "Reports"}</p>
                      </div>
                    </div>
                    <h3>
                      {report?.attributes?.title.length > 30
                        ? report?.attributes?.title?.substr(0, 30) + "..."
                        : report?.attributes?.title}
                    </h3>
                    {report?.attributes?.field_d?.attributes?.uri.url && (
                      <div className={style.reBtns}>
                        <button className={style.viewBtn}>
                          <a
                            target="_blank"
                            href={
                              siteUrl +
                              report?.attributes?.field_d?.attributes?.uri.url
                            }
                          >
                            View report
                          </a>
                        </button>
                        <a
                          target="_blank"
                          href={
                            siteUrl +
                            report?.attributes?.field_d?.attributes?.uri.url
                          }
                        >
                          <button
                            className={style.downloadBtn}
                            type="button"
                            // onClick={() =>
                            //   handleDownload(
                            //     report?.attributes?.field_d?.attributes?.uri.url
                            //   )
                            // }
                          >
                            <Image
                              className="mr-1"
                              src={download}
                              alt="download"
                            />
                            Download
                          </button>{" "}
                        </a>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}

          {/* {showMore && ( */}

          {/* )} */}
          {results?.length === 0 && (
            <div className={style.moreBtn}>
              <p className="">No results found</p>
            </div>
          )}

          <div className={style.moreBtn}>
            <button onClick={loadMore}>Load more</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseStudies;
