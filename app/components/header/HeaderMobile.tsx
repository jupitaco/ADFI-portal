"use client";
import React, { useEffect, useRef, useState } from "react";
import style from "./Header.module.scss";
import Image from "next/image";

import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";
import Link from "next/link";

import Ham from "./assets/ham.svg";
import Close from "./assets/close.svg";
import { gsap, Power3, Expo } from "gsap";
// import { AccordionDemo } from "./Accordion";

// import Accordion from "@mui/material/Accordion";
// import AccordionDetails from "@mui/material/AccordionDetails";
// import AccordionSummary from "@mui/material/AccordionSummary";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccordionTwo from "./Accordion2";
import { useRouter } from "next/navigation";

const HeaderMobile = () => {
  const menu = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const openMenu = useRef<HTMLImageElement | null>(null);
  const closeMenu = useRef<HTMLImageElement | null>(null);
  const router = useRouter();
  const link1 = useRef<any>(null);
  const link2 = useRef<any>(null);
  const link3 = useRef<any>(null);
  const link4 = useRef<any>(null);

  const [expanded, setExpanded] = useState<any>(false);
  const handleChange = (panel: any) => (event: any, isExpanded: any) => {
    event.preventDefault();
    setExpanded(isExpanded ? panel : false);
  };

  const handleToggle = () => {
    openMenu.current?.classList.toggle("active");
  };

  useEffect(() => {
    //const menuItems = document.querySelectorAll(".mLinks > li");
    const t1 = gsap.timeline();
    t1.to(menu?.current, 1, {
      right: 0,
      ease: Power3.easeInOut,
      duration: 0.1,
    });
    t1.to(overlay?.current, 1, {
      opacity: 0,
      ease: Power3.easeInOut,
      duration: 0.1,
    });
    // t1.staggerTo(
    //   menuItems,
    //   0.3,
    //   { y: -60, opacity: 1, ease: Expo.easeOut },
    //   "0.1"
    // );

    (openMenu.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };

    (closeMenu.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };

    (link1.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };
    (link2.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };
    (link3.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };
    (link4.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };

    t1.reverse();

    // const handleLinksToggle = () => {
    //   t1.reversed(!t1.reversed());
    // };
    // handleLinksToggle();
  }, []);
  return (
    <>
      <div className={style.contentM}>
        <div className={style.navLinks}>
          <div className="flex items-center">
            <Image className={style.logo1} src={OtherLogo} alt="Logo" />

            <div className={style.line}></div>
            <Image className={style.logo2} src={adfiLogo} alt="Logo" />
          </div>
          <div className={style.line}></div>
          <Link href="/">
            {" "}
            <p> Data Portal</p>
          </Link>
        </div>
        <div className={style.hamburger}>
          <Image
            alt="hamburger"
            src={Ham}
            ref={openMenu}
            onClick={handleToggle}
          />
        </div>
        <div className={style.navMenu} ref={menu}>
          <div className={style.menuOverlay}></div>
          <div className={style.menuMain}>
            <div className={style.menuTop}>
              <Image
                src={Close}
                alt="menu"
                ref={closeMenu}
                onClick={handleToggle}
              />
            </div>
            <div className={style.menuContent}>
              <ul className={`${style.menuLinks} mLinks`}>
                <li ref={link1}>
                  <Link href="/">Home</Link>
                </li>
                <li ref={link2}>
                  <Link href="/countries">Countries & Regions</Link>
                </li>
                <li ref={link3}>
                  <Link href="/indicators">Indicators</Link>
                </li>
                <li>
                  {/* More */}
                  {/* <AccordionDemo /> */}
                </li>
                <li>
                  {/* <Link href="/about">More</Link> */}
                  {/* <div className={style.accMain}>
                    <Accordion
                      elevation={0}
                      sx={{
                        borderRadius: "8px",
                        // paddingLeft: "-1em",

                        // "&:before": { height: "0px" },
                      }}
                      className={style.acc}
                      expanded={expanded === 1}
                      onChange={handleChange(1)}
                      key={1}
                    >
                      <AccordionSummary
                        className={style.accLabel}
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                        sx={{
                          paddingLeft: "2.5em",
                        }}
                      >
                        More
                      </AccordionSummary>
                      <AccordionDetails
                        className={style.accDetails}
                        sx={{
                          "&:after": { height: "0px", marginLeft: "-2em" },
                        }}
                      >
                        <ul>
                          <li>
                            {" "}
                            <Link href="/dashboard/applications">
                              Visa Applications
                            </Link>{" "}
                          </li>
                          <li>
                            {" "}
                            <Link href="/dashboard/documents">
                              My Documents
                            </Link>{" "}
                          </li>
                          <li>
                            <Link href="/dashboard/profile">Profile</Link>{" "}
                          </li>
                        </ul>
                      </AccordionDetails>
                    </Accordion>
                  </div> */}
                  <AccordionTwo />
                </li>
                <li ref={link4}>
                  <Link href="mailto:adfi@afdb.org">Contact us</Link>
                </li>
              </ul>
            </div>
            <div className={style.menuBtm}>
              <ul>
                <li>English</li> <li>French</li> <li>Portuguese</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeaderMobile;
