"use client";

import React, { useEffect, useState } from "react";
import style from "@/app/Generic.module.scss";
import Image from "next/image";

import heroImg from "./assets/case.png";
//import Re1 from "./assets/re1.png";
import Empty from "./assets/empty.png";
//import Re2 from "./assets/re2.png";
import { SelectFilter } from "./FilterSelect";
import Dropdown from "./Dropdown";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "../utils/requestMethods";
import { format } from "date-fns";

const CaseStudies = () => {
  //const [results, setResults] = useState<any>([]);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const endpoint = `${baseUrl}jsonapi/node/database_reports`;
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

  const reportsQuery = useQuery({
    queryKey: ["caseStudies"],
    queryFn: async () =>
      await fetchAllPages(endpoint).then((res: any) => {
        return res;
      }),
  });
  //console.log("case studies", reportsQuery?.data);

  const reportsData = reportsQuery?.data
    ? Object.values(reportsQuery?.data)
    : [];
  const ITEMS_PER_LOAD = 11; // Number of items to load each time
  const [results, setResults] = useState<any>();
  useEffect(() => {
    //reportsData && setResults(reportsData);
    reportsQuery?.data && setResults(reportsData.slice(0, ITEMS_PER_LOAD));

    console.log("reportsData", reportsData);
    console.log("results", results);
  }, [reportsQuery?.data]);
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

  const handleDownload = async () => {
    try {
      const response = await fetch(
        "https://adfiportal.online/sites/default/files/2024-11/african_economic_outlook_aeo_2024_0.pdf"
      );
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "african_economic_outlook_2024.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };
  return (
    <>
      <div className={style.container}>
        <div className={style.hero}>
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtC}>
                <h2>Case studies & reports</h2>
                <p>
                  All reports, guides, case studies for all country profiles and
                  their authors are found here.
                </p>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={heroImg} alt="Case studies & reports" />
            </div>
          </div>
        </div>
        <div className={style.content}>
          <div className={style.filters}>
            <div className={style.filtersBox}>
              {/* <SelectFilter /> */}
              <div className={style.filter}>
                <Dropdown
                  value="Type"
                  options={["Reports", "Case Studies", "Guides"]}
                  content="Regular"
                />
              </div>
              <div className={style.filter}>
                <Dropdown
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
                // value={searchQuery}
                // onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          {reportsQuery?.isLoading ? (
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
              {results?.map((report: any, index: any) => (
                <div className={style.report}>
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
                    <Image src={Empty} alt="report" />
                    <div className={style.reTag}>
                      <p>{report?.attributes?.field_type || "Reports"}</p>
                    </div>
                  </div>
                  <h3>
                    {report?.attributes?.title.length > 42
                      ? report?.attributes?.title?.substr(0, 42) + "..."
                      : report?.attributes?.title}
                  </h3>
                  <div className={style.reBtns}>
                    <button className={style.viewBtn}>
                      <a
                        href="https://adfiportal.online/sites/default/files/2024-11/african_economic_outlook_aeo_2024_0.pdf"
                        download="african_economic_outlook_2024.pdf"
                      >
                        View
                      </a>
                    </button>
                    <button
                      className={style.downloadBtn}
                      onClick={handleDownload}
                    >
                      {/* countries and regions should be calculated */}

                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M7 1.3125C7.11603 1.3125 7.22731 1.35859 7.30936 1.44064C7.39141 1.52269 7.4375 1.63397 7.4375 1.75V8.56917L9.31583 6.69083C9.35589 6.64785 9.40419 6.61337 9.45785 6.58946C9.51152 6.56555 9.56945 6.55269 9.62819 6.55165C9.68694 6.55062 9.74529 6.56142 9.79976 6.58343C9.85424 6.60543 9.90373 6.63818 9.94527 6.67973C9.98682 6.72127 10.0196 6.77076 10.0416 6.82523C10.0636 6.87971 10.0744 6.93806 10.0733 6.9968C10.0723 7.05555 10.0595 7.11348 10.0355 7.16715C10.0116 7.22081 9.97715 7.26911 9.93417 7.30917L7.30917 9.93417C7.22713 10.0161 7.11594 10.0621 7 10.0621C6.88406 10.0621 6.77286 10.0161 6.69083 9.93417L4.06583 7.30917C4.02285 7.26911 3.98837 7.22081 3.96446 7.16715C3.94055 7.11348 3.92769 7.05555 3.92665 6.9968C3.92562 6.93806 3.93642 6.87971 3.95843 6.82523C3.98043 6.77076 4.01318 6.72127 4.05473 6.67973C4.09627 6.63818 4.14576 6.60543 4.20023 6.58343C4.25471 6.56142 4.31306 6.55062 4.3718 6.55165C4.43055 6.55269 4.48848 6.56555 4.54215 6.58946C4.59581 6.61337 4.64411 6.64785 4.68417 6.69083L6.5625 8.56917V1.75C6.5625 1.63397 6.60859 1.52269 6.69064 1.44064C6.77269 1.35859 6.88397 1.3125 7 1.3125ZM1.75 9.1875C1.86603 9.1875 1.97731 9.23359 2.05936 9.31564C2.14141 9.39769 2.1875 9.50897 2.1875 9.625V10.9375C2.1875 11.1696 2.27969 11.3921 2.44378 11.5562C2.60788 11.7203 2.83044 11.8125 3.0625 11.8125H10.9375C11.1696 11.8125 11.3921 11.7203 11.5562 11.5562C11.7203 11.3921 11.8125 11.1696 11.8125 10.9375V9.625C11.8125 9.50897 11.8586 9.39769 11.9406 9.31564C12.0227 9.23359 12.134 9.1875 12.25 9.1875C12.366 9.1875 12.4773 9.23359 12.5594 9.31564C12.6414 9.39769 12.6875 9.50897 12.6875 9.625V10.9375C12.6875 11.4016 12.5031 11.8467 12.1749 12.1749C11.8467 12.5031 11.4016 12.6875 10.9375 12.6875H3.0625C2.59837 12.6875 2.15325 12.5031 1.82506 12.1749C1.49687 11.8467 1.3125 11.4016 1.3125 10.9375V9.625C1.3125 9.50897 1.35859 9.39769 1.44064 9.31564C1.52269 9.23359 1.63397 9.1875 1.75 9.1875Z"
                          fill="#213738"
                        />
                      </svg>
                      <a
                        href="https://adfiportal.online/sites/default/files/2024-11/african_economic_outlook_aeo_2024_0.pdf"
                        download="african_economic_outlook_2024.pdf"
                      >
                        Download
                      </a>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {currentIndex < reportsData.length && (
            <div className={style.moreBtn}>
              <button onClick={loadMore}>Load more</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CaseStudies;
