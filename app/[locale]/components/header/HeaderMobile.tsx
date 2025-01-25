"use client";
import React, { useRef, useState } from "react";
import style from "./Header.module.scss";
import Image from "next/image";

import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";

import Ham from "./assets/ham.svg";
import Close from "./assets/close.svg";
import AccordionTwo from "./Accordion2";
import { Link } from "@/i18n/routing";
import { Locale, usePathname, useRouter } from "@/i18n/routing";
import { useParams } from "next/navigation";

const HeaderMobile = () => {
  const menu = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const router = useRouter();

  const pathname = usePathname();
  const params = useParams();

  function handleLang(nextLocale: string) {
    router.replace(
      // @ts-expect-error -- TypeScript will validate that only known `params`
      // are used in combination with a given `pathname`. Since the two will
      // always match for the current route, we can skip runtime checks.
      { pathname, params },
      { locale: nextLocale as Locale }
    );
  }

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
        <div className={style.navMenu}>
          {/* <div className={`overlay ${menuOpen ? "overlay-active" : ""}`}></div> */}
          <div
            className={style.menuMain + " " + (menuOpen ? style.menuOpen : "")}
          >
            <div className={style.menuTop}>
              <Image src={Close} alt="menu" onClick={toggleMenu} />
            </div>
            <div className={style.menuContent}>
              <ul className={`${style.menuLinks} mLinks`}>
                <li>
                  <Link href={"/" as "/"} onClick={toggleMenu}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href={"/countries" as "/"} onClick={toggleMenu}>
                    Countries & Regions
                  </Link>
                </li>
                <li>
                  <Link href={"/indicators" as "/"} onClick={toggleMenu}>
                    Indicators
                  </Link>
                </li>
                <li>
                  <Link href={"/about" as "/"} onClick={toggleMenu}>
                    About ADFI
                  </Link>
                </li>

                <li>
                  <AccordionTwo toggleMenu={toggleMenu} />
                </li>
                <li>
                  <a href="mailto:adfi@afdb.org">Contact us</a>
                </li>
              </ul>
            </div>
            <div className={style.menuBtm}>
              <ul>
                <li onClick={() => handleLang("en")}>English</li>
                <li onClick={() => handleLang("fr")}>French</li>
                <li onClick={() => handleLang("pt")}>Portuguese</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeaderMobile;
