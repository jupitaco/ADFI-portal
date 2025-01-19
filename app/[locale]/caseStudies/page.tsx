"use client";
import React, { useEffect, useState } from "react";
import style from "@/app/[locale]/Generic.module.scss";
import Image from "next/image";

import heroImg from "./assets/case.png";
import Empty from "./assets/empty.png";
//import { SelectFilter } from "./FilterSelect";
import Dropdown from "./Dropdown";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest } from "../utils/requestMethods";
import { format } from "date-fns";
import download from "./assets/download.svg";
import { useTranslations } from "next-intl";
import { convertFieldName } from "../utils/format";

interface Report {
  _id: string;
  publication_date: string;
  title: string;
  langcode: string;
  publisher: string;
  report: string;
  sector: string;
  type: string | null;
  Image?: string;
  file?: string;
  createdAt: string;
  updatedAt: string;
}

interface ReportsResponse {
  currentPage: number;
  totalPages: number;
  totalReports: number;
  reports: Report[];
}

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
  const [isSearching, setIsSearching] = useState(false);
  const [filters, setFilters] = useState<{
    publisher: string;
    sector: string;
    type: string;
  }>({
    publisher: "",
    sector: "",
    type: "",
  });

  const [reports, setReports] = useState<Report[]>([]);
  const [visibleReports, setVisibleReports] = useState<number>(8);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalReports, setTotalReports] = useState<number>(0);

  const limit = 10;

  const t = useTranslations("Case studies");
  const tr = useTranslations("General");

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

  //const endpoint = `drupalconnection/reports/fetch-all`;
  const endpoint = `/adfistreamone/reports/fetch-all-reports?page=${currentPage}&limit=${limit}`;

  useEffect(() => {
    const fetchReports = async () => {
      setIsLoading(true);
      try {
        const response = await customPublicRequest.get<ReportsResponse>(
          endpoint
        );
        setReports((prevReports) => {
          const newReports = response.data.reports.filter(
            (newReport) =>
              !prevReports?.some((report) => report._id === newReport._id)
          );
          return [...prevReports, ...newReports];
        });
        setTotalReports(response.data.totalReports);
      } catch (error) {
        console.error("Error fetching reports:", error);
      }
      setIsLoading(false);
    };

    if (
      searchTerm.length < 1 &&
      !isSearching &&
      !filters.publisher &&
      !filters.sector &&
      !filters.type
    ) {
      fetchReports();
    }
  }, [currentPage, isSearching, filters]);

  const handleSearch = async (query: string) => {
    if (query.length > 2) {
      setIsSearching(true);
      try {
        const response = await customPublicRequest.get(
          `adfistreamone/reports/search?query=${query}`
        );
        console.log("response", response?.data);

        setReports(response.data?.data);
        setTotalReports(response.data?.count);
      } catch (error) {
        console.error("Error searching reports:", error);
      }
    } else if (query.length === 0) {
      setIsSearching(false);
      setCurrentPage(1); // Reset to page 1 for non-search mode
      setReports([]); // Clear reports to trigger re-fetch
    }
  };

  // const handleFilter = async () => {
  //   try {
  //     const response = await customPublicRequest.get(
  //       `adfistreamone/reports/filter?publisher=${filters.publisher}&sector=${filters.sector}&type=${filters.type}`
  //     );
  //     console.log("response", response?.data);

  //     setReports(response.data.reports);
  //     setTotalReports(response.data.totalReports);
  //   } catch (error) {
  //     console.error("Error filtering reports:", error);
  //   }
  // };
  const handleFilterChange = async (filterType: string, value: string) => {
    setFilters((prevFilters) => ({ ...prevFilters, [filterType]: value }));

    try {
      const response = await customPublicRequest.get(
        `/adfistreamone/reports/filter?publisher=${
          filterType === "publisher" ? value : filters.publisher
        }&sector=${filterType === "sector" ? value : filters.sector}&type=${
          filterType === "type" ? value : filters.type
        }`
      );
      console.log("filters", response?.data);
      setReports(response.data?.data);
      setTotalReports(response.data.count);
    } catch (error) {
      console.error("Error filtering reports:", error);
    }
  };

  const handleLoadMore = () => {
    if (visibleReports < totalReports) {
      setVisibleReports((prevVisible) => prevVisible + 8);

      if (
        !isSearching &&
        visibleReports + 8 > reports.length &&
        currentPage < Math.ceil(totalReports / limit)
      ) {
        setCurrentPage((prevPage) => prevPage + 1);
      }
    }
  };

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

  // old filter query
  const filterQuery = useQuery({
    queryKey: ["caseStudiesFilter", currentOption, actualDrop],
    queryFn: async () =>
      await customPublicRequest.get(filterEndpoint).then((res: any) => {
        return res.data;
      }),
  });
  filterQuery?.data && console.log("case studies filter", filterQuery?.data);
  // old search
  //const searchEndpoint = `drupalconnection/reports/title/search?titleKeyword=${searchTerm}`;
  // const searchQuery = useQuery({
  //   queryKey: ["caseStudiesSearch", searchTerm.length >= 3],
  //   queryFn: async () =>
  //     await customPublicRequest.get(searchEndpoint).then((res: any) => {
  //       return res.data;
  //     }),
  // });
  //console.log("search query", searchQuery?.data);

  const clearFilters = () => {
    setFilters({
      publisher: "",
      sector: "",
      type: "",
    });
  };

  const types = ["Reports", "Case studies", "Guides"];
  const publishers = [
    "AFDB",
    "AFDB and African Export-Impo",
    "AfricaNenda",
    "World Bank",
    "GSMA",
    "UNDP",
    "IFC",
    "Mckinsey & Company",
    "Better than Cash",
  ];
  const sectors = [
    "Digital Financial Infrastructure",
    "Agriculture",
    "Cybersecurity",
    "African Development Bank Group Publication",
  ];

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
                  value={t("type")}
                  options={types}
                  content="Regular"
                  option={filters.type}
                  filters={filters}
                  setFilters={setFilters}
                  handleFilterChange={handleFilterChange}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                />
              </div>
              <div className={style.filter}>
                <Dropdown
                  option={filters.publisher}
                  filters={filters}
                  setFilters={setFilters}
                  handleFilterChange={handleFilterChange}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                  value={t("pb")}
                  options={publishers}
                  content="Multi"
                />
              </div>
              <div className={style.filter}>
                <Dropdown
                  option={filters.sector}
                  filters={filters}
                  setFilters={setFilters}
                  handleFilterChange={handleFilterChange}
                  currentDrop={currentDrop}
                  setCurrentDrop={setCurrentDrop}
                  setActualDrop={setActualDrop}
                  value={t("sec")}
                  options={sectors}
                  content="Multi"
                />
              </div>
              <div className={style.filter}>
                <button onClick={() => clearFilters()}>{t("clear")}</button>
              </div>

              {/* <div className={style.filter}>
                <Dropdown
                  option={dateRange}
                  filters={filters}
                  setFilters={setFilters}
                  handleFilterChange={handleFilterChange}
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
              </div> */}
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
                placeholder={t("search")}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  handleSearch(e.target.value);
                }}
              />
            </div>
          </div>
          {filterQuery?.isLoading || isLoading ? (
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
              {reports?.length > 0 &&
                reports.slice(0, visibleReports).map(
                  (report) =>
                    report.file && (
                      <div className={style.report} key={report._id}>
                        <div className={style.date}>
                          {/* <p>{formatDate(report?.attributes?.created)}</p> */}
                          <p>
                            {report?.publication_date &&
                              format(
                                new Date(report.publication_date),
                                "dd MMM yyyy"
                              )}
                          </p>
                        </div>
                        <div className={style.imgBox}>
                          <Image
                            width={100}
                            height={100}
                            src={
                              report?.Image ? siteUrl + report?.Image : Empty
                            }
                            alt="report"
                          />
                          {/* <Image src={Empty} alt="report" /> */}
                          <div className={style.reTag}>
                            <p>{report?.type || "Reports"}</p>
                          </div>
                        </div>
                        <h3>
                          {report?.title.length > 30
                            ? report?.title?.slice(0, 30) + "..."
                            : report?.title}
                        </h3>
                        {report?.file && (
                          <div className={style.reBtns}>
                            <button className={style.viewBtn}>
                              <a target="_blank" href={siteUrl + report?.file}>
                                {t("view")}
                              </a>
                            </button>
                            <a target="_blank" href={siteUrl + report?.file}>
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
                                {t("download")}
                              </button>{" "}
                            </a>
                          </div>
                        )}
                      </div>
                    )
                )}
            </div>
          )}

          {reports?.length === 0 && (
            <div className={style.moreBtn}>
              <p className="">No results found</p>
            </div>
          )}

          {visibleReports < totalReports && (
            <div className={style.moreBtn}>
              <button
                //onClick={loadMore}
                onClick={handleLoadMore}
              >
                {t("more")}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CaseStudies;
