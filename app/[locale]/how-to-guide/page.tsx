"use client";
import { allImages } from "@/public/images/allImages";
import HeroImg from "./howTo.png";
import Image from "next/image";
import React, { useEffect } from "react";
import PageTabBtns from "../components/PageTabBtns";
import ShowScroll from "../components/ShowScroll";
import { useLocale, useTranslations } from "next-intl";
import SearchEn from "./screenshots/search-en.png";
import SearchFr from "./screenshots/search-fr.png";
import SearchPt from "./screenshots/search-pt.png";
import DlEn from "./screenshots/dl-en.png";
import DlFr from "./screenshots/dl-fr.png";
import DlPt from "./screenshots/dl-pt.png";
import ChartEn from "./screenshots/ch-en.png";
import ChartFr from "./screenshots/ch-fr.png";
import ChartPt from "./screenshots/ch-pt.png";
import ShareEn from "./screenshots/sh-en.png";
import ShareFr from "./screenshots/sh-fr.png";
import SharePt from "./screenshots/sh-pt.png";
//import { useQuery } from "@tanstack/react-query";
import TabBtns from "./Tabs";
import style from "@/app/[locale]/Generic.module.scss";
import styles from "./HowTo.module.scss";

const tabData = [
  {
    id: "#Getstarted",
    title: "Get Started",
  },
  {
    id: "#Features",
    title: "Key Features",
  },
  {
    id: "#Search",
    title: "Search Bar",
  },
  {
    id: "#Countries",
    title: "Countries and regions",
  },
  {
    id: "#Indicators",
    title: "Indicators",
  },
  {
    id: "#Analysis",
    title: "Comparative analysis",
  },
  {
    id: "#Charts",
    title: "Charts",
  },
  {
    id: "#Downloading",
    title: "Downloading",
  },
  {
    id: "#Sharing",
    title: "Sharing",
  },
];

export default function page() {
  const t = useTranslations("HowtoGuide");
  const g = useTranslations("General");
  const c = useTranslations("SingleCountry");

  const locale = useLocale();

  return (
    <main className={style.container}>
      <section className={style.hero} id="top">
        <div className={style.heroContent}>
          <div className={style.heroTxt}>
            <div className={style.heroTxtA}>
              <h2>{t("title")}</h2>
              <p>{t("subtitle")}</p>
            </div>
          </div>
          <div className={style.heroImg}>
            <Image src={HeroImg} alt="How to guide" />
          </div>
        </div>
      </section>
      <div className={style.contentA}>
        <ShowScroll />
        <section className=" py-10  ">
          <h5 className="text-xl font-medium text-pryColor">
            {g("pageGuide")}
          </h5>
          <div className={styles.tabs}>
            <TabBtns data={tabData} />
          </div>
          <hr className="mt-3 text-grayish-50" />

          <article id="Getstarted" className={styles.textBox}>
            <h3>{t("started")}</h3>
            <ul className="list-disc pl-5 space-y-3 mt-5">
              <li>
                {t("startedOne")}{" "}
                <a
                  className="cursor text-darkGreen underline"
                  href="https://adfi.vercel.app/"
                >
                  https://adfi.vercel.app
                </a>{" "}
                {t("startedOneB")}
              </li>
              {Array.from({ length: 1 }, (_, index) => (
                <li key={index}>{t(`startedItems.${index}`)}</li>
              ))}
            </ul>
          </article>

          <article id="Features" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              {t("keyFeats")}
            </h3>
            <ul className=" list-decimal pl-5 space-y-3 mt-5">
              {Array.from({ length: 7 }, (_, index) => (
                <li key={index}>{t(`keyFeatsItems.${index}`)}</li>
              ))}
            </ul>
          </article>

          <article id="Search" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("searchB")}
            </h3>
            <p>{t("searchBTxt")}</p>

            <figure className="w-8/12 mx-auto my-7">
              <Image
                src={
                  locale === "pt"
                    ? SearchPt
                    : locale === "fr"
                    ? SearchFr
                    : SearchEn
                }
                alt="Search"
              />
            </figure>

            <ul className=" list-disc pl-5 space-y-3 mt-5">
               
              {/* <li>
              Note: Only one indicator can be displayed at a time. However, you
              can add multiple countries for comparison.{" "}
            </li>
            <li>
              Reset: Click the exit icon next to the search box to clear your
              search and start fresh.
            </li>
            <li>
              Example: Search for "mobile money regulatory" to view the relevant
              data
            </li> */}
              {Array.from({ length: 3 }, (_, index) => (
                <li
                  key={index}
                  dangerouslySetInnerHTML={{
                    __html: t(`searchItems.${index}`),
                  }}
                ></li>
              ))}
            </ul>
          </article>

          <article id="Countries" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("countries")}
            </h3>
            <p>{t("countryTxt")}</p>
            <p className="mt-3">{t("countryListTxt")}</p>
            <ul className=" list-disc pl-5 space-y-3 mt-1">
              {/* <li>
              Navigate to the Countries and Regions tab from the homepage or top
              menu.
            </li>
            <li>
              Browse the alphabetical list or use the search bar to find a
              specific country or region.
            </li>
            <li>
              Select a country to view its profile, including key indicators,
              datasets, and visualisations.
            </li>
            <li>
              Filter data by choosing different indicators or adjusting the time
              period.
            </li>
            <li>
              Additional Resources: Some country or region pages may offer
              downloadable reports or case studies.
            </li> */}
              {Array.from({ length: 5 }, (_, index) => (
                <li key={index}>{t(`countryList.${index}`)}</li>
              ))}
            </ul>
          </article>

          <article id="Indicators" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("indicators")}
            </h3>
            <ul className={styles.tabs}>
              <li className="border border-grayish-200 bg-grayish-150 p-2">
                {c("socio")}
              </li>
              <li className="border border-grayish-200 bg-grayish-150 p-2">
                {c("dig")}
              </li>

              <li className="border border-grayish-200 bg-grayish-150 p-2">
                {c("fin")}
              </li>
              {/* <li className="border border-grayish-200 bg-grayish-150 p-2">
              Payments
            </li> */}
              <li className="border border-grayish-200 bg-grayish-150 p-2">
                {c("pol")}
              </li>
              <li className="border border-grayish-200 bg-grayish-150 p-2">
                {c("msm")}
              </li>
            </ul>
            <br />
            <p>{t("indicatorTxt")}</p>
            <p className="mt-3"> {t("indicatorListTxt")}</p>
            <ul className=" list-disc pl-5 space-y-3 mt-1">
              {Array.from({ length: 5 }, (_, index) => (
                <li key={index}>{t(`indicatorList.${index}`)}</li>
              ))}
            </ul>
          </article>

          <article id="Analysis" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("comparative")}
            </h3>
            <p>{t("compTxt")}</p>

            <figure className="w-8/12 mx-auto my-7">
              <Image
                src={
                  locale === "pt"
                    ? ChartPt
                    : locale === "fr"
                    ? ChartFr
                    : ChartEn
                }
                alt="charts"
              />
            </figure>

            <p className="mt-3">{t("compListTxt")}</p>

            <ul className=" list-disc pl-5 space-y-3 mt-5">
              {Array.from({ length: 5 }, (_, index) => (
                <li key={index}>{t(`compList.${index}`)}</li>
              ))}
            </ul>
          </article>

          <article id="Charts" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("charts")}
            </h3>
            <p>{t("chartTxt")}</p>

            <figure className="w-8/12 mx-auto my-7">
              <Image
                src={
                  locale === "pt"
                    ? ChartPt
                    : locale === "fr"
                    ? ChartFr
                    : ChartEn
                }
                alt="charts"
              />
            </figure>

            <p className="mt-3">{t("chartListTxt")}</p>

            <ul className=" list-disc pl-5 space-y-3 mt-5">
              <ul className=" list-disc pl-5 space-y-3 mt-5">
                {Array.from({ length: 5 }, (_, index) => (
                  <li key={index}>{t(`chartList.${index}`)}</li>
                ))}
              </ul>
            </ul>
          </article>
          <article id="Downloading" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("download")}
            </h3>
            <p>{t("downloadTxt")}</p>

            <figure className="w-3/12 mx-auto my-5">
              <Image
                src={locale === "fr" ? DlFr : locale === "pt" ? DlPt : DlEn}
                alt="download"
              />
            </figure>

            <p className="mt-3">{t("downloadListTxt")}</p>

            <ul className=" list-disc pl-5 space-y-3 mt-5">
              {Array.from({ length: 3 }, (_, index) => (
                <li key={index}>{t(`downloadList.${index}`)}</li>
              ))}
            </ul>
          </article>
          <article id="Sharing" className={styles.textBox}>
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
              {t("share")}
            </h3>
            <p>{t("shareTxt")}</p>

            <figure className="w-8/12 mx-auto my-7">
              <Image
                src={
                  locale === "pt"
                    ? SharePt
                    : locale === "fr"
                    ? ShareFr
                    : ShareEn
                }
                alt="share"
              />
            </figure>

            <p className="mt-3">{t("shareListTxt")}</p>

            <ul className=" list-disc pl-5 space-y-3 mt-5">
              {Array.from({ length: 4 }, (_, index) => (
                <li key={index}>{t(`shareList.${index}`)}</li>
              ))}
            </ul>
          </article>
        </section>
      </div>
    </main>
  );
}
