"use client";
import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import PageTabBtns from "../components/PageTabBtns";
import ShowScroll from "../components/ShowScroll";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import TabBtns from "./Tabs";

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
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  const t = useTranslations("HowtoGuide");
  const g = useTranslations("General");
  const c = useTranslations("SingleCountry");

  return (
    <main className="mt-24 text-pryColor">
      <section
        className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100"
        id="top"
      >
        <ShowScroll />
        <article className="w-full lg:w-6/12 space-y-5 pl-20">
          <h2 className="text-2xl lg:text-5xl text-pryColor font-semibold">
            {t("title")}
          </h2>
          <p>{t("subtitle")}</p>
        </article>
        <figure className="flex-1">
          <Image src={allImages.guideHero} alt="" className="!w-full !h-full" />
        </figure>
      </section>

      <section className="container py-10  ">
        <h5 className="text-xl font-medium text-pryColor">{g("pageGuide")}</h5>
        <div className="space-x-2 my-5">
          <TabBtns data={tabData} />
        </div>
        <hr className="text-grayish-150" />

        <article id="Getstarted" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            {t("started")}
          </h3>
          <ul className="list-disc pl-5 space-y-3 mt-5">
            <li>
              {t("startedOne")}{" "}
              <a
                className="cursor text-darkGreen underline"
                href="https://adfi.vercel.app/"
              >
                https://adfi.vercel.app/
              </a>{" "}
              {t("startedOneB")}
            </li>
            {Array.from({ length: 1 }, (_, index) => (
              <li key={index}>{t(`startedItems.${index}`)}</li>
            ))}
          </ul>
        </article>

        <article id="Features" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            {t("keyFeats")}
          </h3>
          <ul className=" list-decimal pl-5 space-y-3 mt-5">
            {Array.from({ length: 7 }, (_, index) => (
              <li key={index}>{t(`keyFeatsItems.${index}`)}</li>
            ))}
          </ul>
        </article>

        <article id="Search" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("searchB")}
          </h3>
          <p>{t("searchBTxt")}</p>

          <figure className="w-8/12 mx-auto my-5">
            <Image src={allImages.search} alt="" />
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

        <article id="Countries" className="mt-10">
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

        <article id="Indicators" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("indicators")}
          </h3>
          <ul className="my-5 flex items-center gap-2 text-xs">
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
          <p>{t("indicatorTxt")}</p>
          <p className="mt-3"> {t("indicatorListTxt")}</p>
          <ul className=" list-disc pl-5 space-y-3 mt-1">
            {Array.from({ length: 5 }, (_, index) => (
              <li key={index}>{t(`indicatorList.${index}`)}</li>
            ))}
          </ul>
        </article>

        <article id="Analysis" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("comparative")}
          </h3>
          <p>{t("compTxt")}</p>

          <figure className="w-8/12 mx-auto my-5">
            <Image src={allImages.guidechart1} alt="" />
          </figure>

          <p className="mt-3">{t("compListTxt")}</p>

          <ul className=" list-disc pl-5 space-y-3 mt-5">
            {Array.from({ length: 5 }, (_, index) => (
              <li key={index}>{t(`compList.${index}`)}</li>
            ))}
          </ul>
        </article>

        <article id="Charts" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("charts")}
          </h3>
          <p>{t("chartTxt")}</p>

          <figure className="w-8/12 mx-auto my-5">
            <Image src={allImages.guidechart2} alt="" />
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
        <article id="Downloading" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("download")}
          </h3>
          <p>{t("downloadTxt")}</p>

          <figure className="w-3/12 mx-auto my-5">
            <Image src={allImages.Download} alt="" />
          </figure>

          <p className="mt-3">{t("downloadListTxt")}</p>

          <ul className=" list-disc pl-5 space-y-3 mt-5">
            {Array.from({ length: 3 }, (_, index) => (
              <li key={index}>{t(`downloadList.${index}`)}</li>
            ))}
          </ul>
        </article>
        <article id="Sharing" className="mt-10">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold mb-2">
            {t("share")}
          </h3>
          <p>{t("shareTxt")}</p>

          <figure className="w-8/12 mx-auto my-5">
            <Image src={allImages.guidechart3} alt="" />
          </figure>

          <p className="mt-3">{t("shareListTxt")}</p>

          <ul className=" list-disc pl-5 space-y-3 mt-5">
            {Array.from({ length: 4 }, (_, index) => (
              <li key={index}>{t(`shareList.${index}`)}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
