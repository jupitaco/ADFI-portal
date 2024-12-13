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
import Link from "next/link";
//import path from "path";
import { AnimatePresence } from "framer-motion";
import ContactUs from "../contactUs/ContactUs";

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
    {
      name: "How-to Guide",
      path: "/how-to-guide",
    },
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
      path: "https://www.adfi.org/digital-infrastructure",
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
    {
      name: "Metrics Directory",
      path: "/metrics",
    },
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
              <p>
                African Development Bank Group Tour B, Cité Administrative, 6th
                Floor Avenue Jean Paul II, Plateau Abidjan, Côte d’Ivoire
              </p>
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
                <h3>About Us</h3>
                <ul className="mt-3">
                  {aboutLinks.map((link) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>Our Work</h3>
                <ul className="mt-3">
                  {workLinks.map((link) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>ADFI Portal</h3>
                <ul className="mt-3">
                  {portalLinks.map((link) => (
                    <li key={link.path}>
                      <Link href={link.path}>{link.name}</Link>
                    </li>
                  ))}
                  <li
                    className="cursor-pointer"
                    onClick={() => setShowModal(true)}
                  >
                    <p>Contact us</p>
                  </li>
                </ul>
              </div>
              <div className={style.infoBox}>
                <h3>News & Resources</h3>
                <ul className="mt-3">
                  {newsLinks.map((link) => (
                    <li key={link.path}>
                      <a target="_blank" href={link.path}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className={style.footerBottom}>
            <p className="mr-6">© African Development Bank Group 2024</p>
            <a
              target="_blank"
              href="https://www.adfi.org/privacy-policy"
              className=""
            >
              <p className={style.pri}>Privacy Policy</p>{" "}
            </a>
            <a target="_blank" href="https://www.adfi.org/terms-use">
              <p>Terms of use</p>{" "}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
