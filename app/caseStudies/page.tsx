"use client";
import React, { useEffect, useState } from "react";
import style from "@/app/Generic.module.scss";
import Image from "next/image";

import heroImg from "./assets/case.png";
import Empty from "./assets/empty.png";
//import { SelectFilter } from "./FilterSelect";
import Dropdown from "./Dropdown";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "../utils/requestMethods";
import { format } from "date-fns";
//import Link from "next/link";

const CaseStudies = () => {
  //const [results, setResults] = useState<any>([]);

  //const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  //const endpoint = `${baseUrl}jsonapi/node/database_reports`;
  // const fetchAllPages = async (path: string): Promise<any[]> => {
  //   let results: any = [];
  //   let nextUrl = `${path}?page[limit]=999`;

  //   while (nextUrl) {
  //     const response = await fetch(nextUrl);
  //     const data: any = await response.json();
  //     results = [...results, ...data.data];
  //     nextUrl = data.links?.next?.href;
  //   }
  //   //console.log("results", results);
  //   return results;
  // };

  const filter = "/and-filter?";
  const endpoint2 = `drupalconnection/reports/fetch-all`;

  const reportsQuery = useQuery({
    queryKey: ["caseStudies"],
    queryFn: async () =>
      // await fetchAllPages(endpoint).then((res: any) => {
      //   return res;
      // }),
      await customPublicRequest.get(endpoint2).then((res: any) => {
        return res.data;
      }),
  });
  //console.log("case studies", reportsQuery?.data);

  const reportsData = reportsQuery?.data
    ? Object.values(reportsQuery?.data)
    : [];
  const ITEMS_PER_LOAD = 11; // Number of items to load each time
  const [results, setResults] = useState<any>();

  useEffect(() => {
    reportsQuery?.data && setResults(reportsData.slice(0, ITEMS_PER_LOAD));
    // console.log("reportsData", reportsData);
    // console.log("results", results);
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

  const siteUrl = "https://adfiportal.online";
  //const siteUrl: any = process.env.NEXT_PUBLIC_BASE_URL;

  const handleDownload = (fileUrl: string) => {
    if (!fileUrl) return; // If no URL is provided, stop execution

    const fullUrl = `${siteUrl}${fileUrl}`; // Combine siteUrl and fileUrl

    // const anchor = document.createElement("a");
    // anchor.href = fullUrl;
    // anchor.download = fileUrl.split("/").pop() || "download.pdf"; // Ensure the file is downloaded with a proper name

    // document.body.appendChild(anchor);
    // anchor.click();
    // document.body.removeChild(anchor);

    // Create a hidden anchor element
    const link = document.createElement("a");
    link.href = `${fullUrl}`;
    link.setAttribute("download", ""); // Forces download
    link.style.display = "none";
    document.body.appendChild(link);

    // Trigger click and cleanup
    link.click();
    document.body.removeChild(link);
  };

  // const handleDownload = async (fileUrl: string) => {
  //   try {
  //     const fullUrl = `${siteUrl}${fileUrl}`;

  //     // Fetch the file
  //     const response = await fetch(fullUrl);
  //     const blob = await response.blob();

  //     // Create download link
  //     const downloadUrl = window.URL.createObjectURL(blob);
  //     const link = document.createElement("a");
  //     link.href = downloadUrl;
  //     link.download = fileUrl.split("/").pop() || "document.pdf"; // Gets filename from URL or uses default

  //     // Trigger download
  //     document.body.appendChild(link);
  //     link.click();

  //     // Cleanup
  //     document.body.removeChild(link);
  //     window.URL.revokeObjectURL(downloadUrl);
  //   } catch (error) {
  //     console.error("Download failed:", error);
  //   }
  // };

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
                    {report?.attributes?.title.length > 42
                      ? report?.attributes?.title?.substr(0, 42) + "..."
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
                          View
                        </a>
                      </button>
                      <button
                        className={style.downloadBtn}
                        type="button"
                        onClick={() =>
                          // handleDownload(
                          //   siteUrl,
                          //   report?.attributes?.field_d?.attributes?.uri.url
                          // )
                          handleDownload(
                            report?.attributes?.field_d?.attributes?.uri.url
                          )
                        }
                      >
                        Download
                      </button>
                    </div>
                  )}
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
