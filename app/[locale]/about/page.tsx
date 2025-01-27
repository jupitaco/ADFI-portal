"use client";
import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./about.module.scss";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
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
  //console.log("aboutQuery", aboutQuery?.data?.data);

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
      {/* <AnimatePresence mode="wait">
        {showModal && <SubscribeModal handleClose={handleClose} />}
      </AnimatePresence> */}

      <div className={style.container}>
        <div className={style.hero} id="top">
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtA}>
                <h2>{aboutPageData?.field_about_hero_title || g("load")}</h2>
                <p>{aboutPageData?.field_about_hero_body || g("load")}</p>
                <Button className="bg-secColor mt-1">
                  <a
                    href="https://www.adfi.org/about-us/overview"
                    target="_blank"
                    rel="no referrer"
                  >
                    {aboutPageData?.field_hero_buttion_text || "..."}
                  </a>
                </Button>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={allImages.abouthero} alt="bout ADFI" />
            </div>
          </div>
        </div>
        <div className={style.contentA}>
          <ShowScroll />
          {aboutQuery?.isLoading ? (
            <div className={style.loadingBx}>
              <CircularProgress color="inherit" size="50px" />
              <p className="mt-4">{g("load")}</p>
            </div>
          ) : (
            <section className="py-10">
              <h5 className="text-xl font-medium text-pryColor">
                {g("pageGuide")}
              </h5>
              <div className={styles.tabs}>
                <a
                  href="#digital"
                  onClick={(e) => handleScroll(e, "#digital")}
                  className="border border-grayish-200 bg-grayish-150 p-2 font-normal text-sm"
                >
                  {aboutPageData?.field_about_item_title}
                </a>
                <a
                  href="#partners"
                  onClick={(e) => handleScroll(e, "#partners")}
                  className="border border-grayish-200 bg-grayish-150 p-2 font-normal text-sm"
                >
                  {aboutPageData?.field_about_second_item_title}
                </a>
              </div>
              <hr className="mt-3 text-grayish-400" />
              <article id="digital" className={styles.textBox}>
                <h3>{aboutPageData?.field_about_item_title}</h3>
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      aboutPageData?.field_about_text_first_content[0].value,
                  }}
                ></div>
                <div className={styles.circles}>
                  <figure>
                    <Image
                      src={allImages.digital}
                      alt="Digital infrastructure"
                    />
                    <figcaption className=" mt-4 text-center font-semibold">
                      {t("infra")}
                    </figcaption>
                  </figure>
                  <figure>
                    <Image src={allImages.policy} alt="Policy & Regulation" />
                    <figcaption className=" mt-4 text-center font-semibold">
                      {t("policy")}
                    </figcaption>
                  </figure>
                  <figure>
                    <Image
                      src={allImages.product}
                      alt="Digital infrastructure"
                    />
                    <figcaption className=" mt-4 text-center font-semibold">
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
              <article id="partners" className={styles.textBox}>
                <h3> {aboutPageData?.field_about_second_item_title}</h3>
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      aboutPageData?.field_about_second_item_text_con.value,
                  }}
                ></div>{" "}
                <figure className={styles.logos}>
                  <Image src={allImages.fpartner1} alt="" />
                  <Image src={allImages.fpartner2} alt="" />
                  <Image src={allImages.fpartner3} alt="" />
                  <Image src={allImages.fpartner4} alt="" />
                  <Image src={allImages.fpartner5} alt="" />
                  <Image src={allImages.fpartner6} alt="" />
                  <Image src={allImages.fpartner7} alt="" />
                </figure>
                <div className={styles.buttonBtm}>
                  <a
                    href="https://www.adfi.org/about-us/our-partners"
                    target="_blank"
                    rel="no referrer"
                  >
                    <button>
                      {aboutPageData?.field_about_page_button_text}
                    </button>
                  </a>
                </div>
              </article>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
