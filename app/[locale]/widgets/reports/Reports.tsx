import React from "react";
import style from "./Reports.module.scss";
import { Link } from "@/i18n/routing";
import { format } from "date-fns";
import Image from "next/image";

import Empty from "./empty.png";
import download from "./download.svg";
import { useTranslations } from "next-intl";

const Reports = ({ data, isLoading }: any) => {
  const siteUrl: any = process.env.NEXT_PUBLIC_BASE_URL;
  //console.log("data", data);

  const handleDownload = (link: string) => {
    //do something
  };
  const t = useTranslations("ReportsWidget");
  const c = useTranslations("Case studies");
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.top}>
            <div className={style.title}>
              <h2>{t("title")} </h2>
              <p>{t("subtitle")}</p>
              {/* <h2>Access ADFI Reports</h2>
              <p>View and download comprehensive reports in Africa</p> */}
            </div>
          </div>

          {isLoading ? (
            <div className={style.reports}>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
              <div className={style.skeleton}></div>
            </div>
          ) : (
            <div className={style.reports}>
              {data?.slice(3, 7)?.map((report: any, index: any) => (
                <div className={style.report} key={index}>
                  <div className={style.date}>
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
                      src={report?.Image ? siteUrl + report?.Image : Empty}
                      alt="report"
                    />
                    {/* <Image src={Empty} alt="report" /> */}
                    <div className={style.reTag}>
                      <p>{report?.type || "Reports"}</p>
                    </div>
                  </div>
                  <h3>
                    {report?.title.length > 40
                      ? report?.title?.substr(0, 28) + "..."
                      : report?.title}
                  </h3>
                  {report?.file && (
                    <div className={style.reBtns}>
                      <button className={style.viewBtn}>
                        <a target="_blank" href={siteUrl + report?.file}>
                          {c("view")}
                        </a>
                      </button>
                      <a target="_blank" href={siteUrl + report?.file}>
                        <button
                          className={style.downloadBtn}
                          type="button"
                          onClick={() => handleDownload(report?.file)}
                        >
                          <Image
                            className="mr-1"
                            src={download}
                            alt="download"
                          />
                          {c("download")}
                        </button>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <Link href={`/caseStudies` as `/`} className={style.reBtn}>
            {" "}
            View more
          </Link>
        </div>
      </div>
    </>
  );
};

export default Reports;
