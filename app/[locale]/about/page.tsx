"use client";

import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./about.module.scss";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SubscribeModal from "../components/subscribeModal/SubscribeModal";
import { handleScroll } from "@/lib/utils";
import ShowScroll from "../components/ShowScroll";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "../utils/requestMethods";
import { CircularProgress } from "@mui/material";

import style from "../Generic.module.scss";
import { useLocale, useTranslations } from "next-intl";

export default function page() {
  const [showModal, setShowModal] = useState(false);
  const [aboutPageData, setAboutPageData] = useState<any>(null);

  const handleClose = () => {
    setShowModal(false);
  };

  useEffect(() => {
    setTimeout(() => {
      setShowModal(true);
    }, 1500);
  }, []);

  const t = useTranslations("About");
  const g = useTranslations("General");
  const locale = useLocale();

  const endpoint = `jsonapi/node/about_page`;
  const aboutQuery = useQuery({
    queryKey: ["aboutPage", locale],
    queryFn: async () =>
      await publicRequest.get(endpoint).then((res: any) => {
        return res.data;
      }),
  });
  console.log("aboutQuery", aboutQuery?.data?.data);

  // useEffect(() => {
  //   // document.querySelectorAll("a").forEach((link) => {
  //   //   link.setAttribute("target", "_blank");
  //   // });
  //   // const links = document.querySelectorAll("a"); // Select all <a> tags in the DOM
  //   // links.forEach((link) => {
  //   //   console.log("link?", link);
  //   //   if (!link.target) {
  //   //     link.setAttribute("target", "_blank"); // Add target="_blank" if not already set
  //   //     link.setAttribute("rel", "noopener noreferrer"); // Add security attributes for external links
  //   //   }
  //   // });
  // }, [aboutQuery?.data?.data]);

  function setAboutDataByLocale(data: any) {
    // Find the correct data based on locale
    const aboutPage = data?.find((item: any) => {
      switch (locale) {
        case "fr":
          return item.attributes.title === "About Page French";
        case "pt":
          return item.attributes.title === "About Page Portugeuse";
        case "en":
          return item.attributes.title === "About page";
        default:
          return item.attributes.title === "About page"; // Fallback to default About Page
      }
    });

    // Set the state if we found matching data
    if (aboutPage) {
      setAboutPageData(aboutPage.attributes);
    }
  }

  // useEffect(() => {
  //   if (aboutQuery?.data?.data) {
  //     if (locale === "en") {
  //       setAboutPageData(aboutQuery?.data?.data[2].attributes);
  //     } else if (locale === "fr") {
  //       setAboutPageData(aboutQuery?.data?.data[1].attributes);
  //     } else if (locale === "pt") {
  //       setAboutPageData(aboutQuery?.data?.data[0].attributes);
  //     }
  //   }
  // }, [aboutQuery?.data?.data, locale]);

  useEffect(() => {
    setAboutDataByLocale(aboutQuery?.data?.data);
  }, [locale, aboutQuery?.data?.data]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showModal && <SubscribeModal handleClose={handleClose} />}
      </AnimatePresence>

      <main className={`${styles.about} mt-24`} id="top">
        <section className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100">
          <ShowScroll />
          <article className="w-full lg:w-6/12 space-y-5 pl-20">
            <h2 className="text-2xl lg:text-4xl text-pryColor font-semibold w-3/4">
              {aboutPageData?.field_about_hero_title || g("load")}
            </h2>
            <p>
              {/* Welcome to the DFI Database produced by ADFI. Learn more about the
              purpose and structure of the Africa Digital Financial Inclusion
              Database and the portal&apos;s owner - The African Digital
              Financial Inclusion Facility. This is your starting point for
              understanding the status quo of Digital Financial Inclusion (DFI)
              across the African continent.{" "} */}
              {aboutPageData?.field_about_hero_body || g("load")}
            </p>

            <Button className="bg-secColor">
              <a
                href="https://www.adfi.org/about-us/overview"
                target="_blank"
                rel="no referrer"
              >
                {aboutPageData?.field_hero_buttion_text || "..."}
              </a>
            </Button>
          </article>
          <figure className="flex-1">
            <Image
              src={allImages.abouthero}
              alt=""
              className="!w-full !h-full"
            />
          </figure>
        </section>

        {aboutQuery?.isLoading ? (
          <div className={style.loadingBx}>
            <CircularProgress color="inherit" size="50px" />
            <p className="mt-4">{g("load")}</p>
          </div>
        ) : (
          <section className="container py-10  ">
            <h5 className="text-xl font-medium text-pryColor">
              {g("pageGuide")}
            </h5>
            <div className="space-x-2 my-5">
              <a
                href="#digital"
                onClick={(e) => handleScroll(e, "#digital")}
                className="border border-grayish-200 bg-grayish-150 p-2"
              >
                {/* Africa Digital Financial Inclusion Facility */}
                {aboutPageData?.field_about_item_title}
              </a>
              <a
                href="#partners"
                onClick={(e) => handleScroll(e, "#partners")}
                className="border border-grayish-200 bg-grayish-150 p-2"
              >
                {/* Funding Partners */}
                {aboutPageData?.field_about_second_item_title}
              </a>
            </div>
            <hr className="text-grayish-150" />

            <article
              id="digital"
              className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
            >
              <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
                {/* Africa Digital Financial Inclusion Facility (ADFI) */}
                {aboutPageData?.field_about_item_title}
              </h3>
              {/* <p>
                This portal has been developed by the Africa Digital Financial
                Inclusion Facility (ADFI).
                <br />
                <br />
                As a leading pan-African multi-donor fund, ADFI seeks to break
                down barriers to the growth, uptake and use of digital financial
                solutions to accelerate financial inclusion in general and
                reduce the gender gap in financial inclusion in particular.
                <br />
                <br />
                ADFI works to make digital financial solutions in Africa
                valuable, affordable, safe and accessible by making strategic
                and catalytic investments across three main pillars: (i) digital
                infrastructure (ii) policy and regulation and (iii) products and
                innovation with gender inclusion and capacity building as
                cross-cutting themes. For more information:{" "}
                <a href="www.adfi.org">www.adfi.org</a>
              </p> */}
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    aboutPageData?.field_about_text_first_content[0].value,
                }}
              ></div>
              <div className="grid grid-cols-3 w-9/12 justify-between gap-5 my-6">
                <figure className="flex flex-col  gap-3 ">
                  <Image
                    src={allImages.digital}
                    alt=""
                    className="size-[120px] mx-auto"
                  />
                  <figcaption className="text-xs text-center font-semibold">
                    {t("infra")}
                  </figcaption>
                </figure>
                <figure className="flex flex-col  gap-3 ">
                  <Image
                    src={allImages.policy}
                    alt=""
                    className="size-[120px] mx-auto"
                  />
                  <figcaption className="text-xs text-center font-semibold">
                    {t("policy")}
                  </figcaption>
                </figure>
                <figure className="flex flex-col  gap-3 ">
                  <Image
                    src={allImages.product}
                    alt=""
                    className="size-[120px] mx-auto"
                  />
                  <figcaption className="text-xs text-center font-semibold">
                    {t("products")}
                  </figcaption>
                </figure>
              </div>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    aboutPageData?.field_about_text_second_content[0].value,
                }}
                // className="list-disc pl-5 space-y-4 mt-8"
                className={styles.list}
              ></div>{" "}
            </article>
            <article
              id="partners"
              className="space-y-4 mt-10 w-11/12 lg:w-9/12 "
            >
              <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
                {aboutPageData?.field_about_second_item_title}
              </h3>
              <div
                dangerouslySetInnerHTML={{
                  __html: aboutPageData?.field_about_second_item_text_con.value,
                }}
              ></div>{" "}
              <figure className="grid grid-cols-2 lg:grid-cols-7 gap-5 items-center">
                <Image src={allImages.fpartner1} alt="" />
                <Image src={allImages.fpartner2} alt="" />
                <Image src={allImages.fpartner3} alt="" />
                <Image src={allImages.fpartner4} alt="" />
                <Image src={allImages.fpartner5} alt="" />
                <Image src={allImages.fpartner6} alt="" />
                <Image src={allImages.fpartner7} alt="" />
              </figure>
              <Button className="bg-secColor">
                <a
                  href="https://www.adfi.org/about-us/our-partners"
                  target="_blank"
                  rel="no referrer"
                >
                  {/* Read more on our Funding Partners */}
                  {aboutPageData?.field_about_page_button_text}
                </a>
              </Button>
            </article>
          </section>
        )}
      </main>
    </>
  );
}
