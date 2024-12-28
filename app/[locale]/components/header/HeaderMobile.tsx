"use client";
import React, { useRef, useState } from "react";
import style from "./Header.module.scss";
import Image from "next/image";

import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";
import Link from "next/link";

import Ham from "./assets/ham.svg";
import Close from "./assets/close.svg";
import AccordionTwo from "./Accordion2";

const HeaderMobile = () => {
  const menu = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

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
          <Image alt="hamburger" src={Ham} onClick={toggleMenu} />
        </div>
        <div className={style.navMenu} ref={menu}>
          <div className={`overlay ${menuOpen ? "overlay-active" : ""}`}></div>
          <div
            className={style.menuMain + " " + (menuOpen ? style.menuOpen : "")}
          >
            <div className={style.menuTop}>
              <Image src={Close} alt="menu" onClick={toggleMenu} />
            </div>
            <div className={style.menuContent}>
              <ul className={`${style.menuLinks} mLinks`}>
                <li>
                  <Link href="/" onClick={toggleMenu}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/countries" onClick={toggleMenu}>
                    Countries & Regions
                  </Link>
                </li>
                <li>
                  <Link href="/indicators" onClick={toggleMenu}>
                    Indicators
                  </Link>
                </li>

                <li>
                  <AccordionTwo toggleMenu={toggleMenu} />
                </li>
                <li>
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
