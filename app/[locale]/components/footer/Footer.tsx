"use client";
import React, { useState } from "react";
import style from "./Footer.module.scss";
import Image from "next/image";

import Logo from "./assets/logo.svg";
import Facebook from "./assets/facebook.svg";
import In from "./assets/in.svg";
import X from "./assets/x.svg";
import Tube from "./assets/tube.svg";
import Mail from "./assets/mail.svg";
import { Link } from "@/i18n/routing";
//import path from "path";
import { AnimatePresence } from "framer-motion";
import ContactUs from "../contactUs/ContactUs";
import { useTranslations } from "next-intl";

const Footer = () => {
  const socials = [
    {
      src: Facebook,
      url: "https://www.facebook.com/adfiAfDB",
    },
    {
      src: X,
      url: "https://twitter.com/ADFI_AfDB",
    },
    {
      src: In,
      url: "https://www.linkedin.com/company/africa-digital-financial-inclusion-facility-adfi/",
    },
    {
      src: Tube,
      url: "https://www.youtube.com/channel/UCyCr344gthWIVfjZKMu6KmA/",
    },
    {
      src: Mail,
      url: "mailto:adfi@afdb.org",
    },
  ];
  const aboutLinks = [
    {
      name: "ADFI Overview",
      path: "https://www.adfi.org/about-us/overview",
    },
    {
      name: "Our Team",
      path: "https://www.adfi.org/about-us/our-team",
    },
    {
      name: "Our Governance",
      path: "https://www.adfi.org/about-us/our-governance",
    },
    {
      name: "Our Funding Partners",
      path: "https://www.adfi.org/about-us/our-partners",
    },
    // {
    //   name: "FAQs",
    //   path: "/faqs",
    // },
    // {
    //   name: "How-to Guide",
    //   path: "/how-to-guide",
    // },
  ];
  const workLinks = [
    {
      name: "Digital Infrastructure",
      path: "https://www.adfi.org/digital-infrastructure",
    },
    {
      name: "Policy and Regulations",
      path: "https://www.adfi.org/policy-and-regulation",
    },
    {
      name: "Digital Products and Innovations",
      path: "https://www.adfi.org/digital-products-and-innovation",
    },
    {
      name: "Capacity Building",
      path: "https://www.adfi.org/capacity-building",
    },
    {
      name: "Gender Inclusivity",
      path: "https://www.adfi.org/gender-inclusivity",
    },
    {
      name: "Projects",
      path: "https://www.adfi.org/news-resources/projects",
    },
  ];
  const portalLinks = [
    {
      name: "Countries & Regions",
      path: "/countries",
    },
    {
      name: "Indicators",
      path: "/indicators",
    },
    {
      name: "About ADFI",
      path: "/about",
    },
    {
      name: "DFI Data Overview",
      path: "/data-overview",
    },
    // {
    //   name: "Metrics Directory",
    //   path: "/metrics",
    // },
    {
      name: "Case Studies and Reports",
      path: "/caseStudies",
    },
    // {
    //   name: "Contact Us",
    //   //path: "mailto:adfi@afdb.org",
    // },
  ];
  const newsLinks = [
    {
      name: "News",
      path: "https://www.adfi.org/news-resources/news",
    },
    {
      name: "Blogs",
      path: "https://www.adfi.org/news-resources/blog",
    },
    {
      name: "Events and Webinars",
      path: "https://www.adfi.org/news-resources/events",
    },
    {
      name: "Call for Proposals",
      path: "https://www.adfi.org/news-resources/call-for-proposals",
    },
    {
      name: "Publications",
      path: "https://www.adfi.org/news-resources/publications",
    },
  ];

  const [showModal, setShowModal] = useState(false);
  const handleClose = () => {
    setShowModal(false);
  };
  const t = useTranslations("Footer");

  return (
    <>
      <AnimatePresence mode="wait">
        {showModal && <ContactUs handleClose={handleClose} />}
      </AnimatePresence>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.footerTop}>
            <Image src={Logo} alt="Logo" />
            <div className={style.socials}>
              {socials.map((social) => (
                <div key={social.url} className={style.circle}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image src={social.src} alt="social" />
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className={style.footerBody}>
            <div className={style.description}>
              <p>{t(`address`)}</p>
              <h2 className="mt-12" style={{ color: "#9FA5A5" }}>
                Email
              </h2>
              <a
                href="mailto:adfi@afdb.org"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                adfi@afdb.org
              </a>
            </div>
            <div className={style.information}>
              <div className={style.infoBox}>
                <h3>{t(`about`)}</h3>
                <ul className="mt-3">
                  {aboutLinks.map((link, i) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {/* {link.name} */}
                        {t(`aboutLinks.${i}.name`)}
                      </a>
                    </li>
                  ))}
                  <Link href={"/how-to-guide" as "/"}>
                    <li>How-to Guide</li>
                  </Link>
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>{t(`work`)}</h3>
                <ul className="mt-3">
                  {workLinks.map((link, i) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {/* {link.name} */}
                        {t(`workLinks.${i}.name`)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>{t(`portal`)}</h3>
                <ul className="mt-3">
                  {portalLinks.map((link, i) => (
                    <li key={link.path}>
                      <Link href={link.path as "/"}>
                        {t(`portalLinks.${i}.name`)}
                      </Link>
                    </li>
                  ))}
                  <li
                    className="cursor-pointer"
                    onClick={() => setShowModal(true)}
                  >
                    <p>{t(`contact`)}</p>
                  </li>
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>{t(`news`)}</h3>
                <ul className="mt-3">
                  {newsLinks.map((link, i) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {/* {link.name} */}
                        {t(`newsLinks.${i}.name`)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={style.footerBottom}>
            <p className="mr-6">{t(`copyright`)}</p>
            <a
              target="_blank"
              href="https://www.adfi.org/privacy-policy"
              className=""
            >
              <p className={style.pri}>{t(`privacy`)}</p>{" "}
            </a>
            <a target="_blank" href="https://www.adfi.org/terms-use">
              <p>{t(`terms`)}</p>{" "}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
