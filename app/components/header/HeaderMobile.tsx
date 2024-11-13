import React, { useEffect, useRef } from "react";
import style from "./Header.module.scss";
import Image from "next/image";

import OtherLogo from "./assets/otherLogo.svg";
import adfiLogo from "./assets/adfiLogo.svg";
import Link from "next/link";

import Ham from "./assets/ham.svg";
import Close from "./assets/close.svg";
import { gsap, Power3, Expo } from "gsap";
import { AccordionDemo } from "./Accordion";

const HeaderMobile = () => {
  const menu = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const openMenu = useRef<HTMLImageElement | null>(null);
  const closeMenu = useRef<HTMLImageElement | null>(null);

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

    t1.reverse();

    (openMenu.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };

    (closeMenu.current as HTMLDivElement).onclick = function () {
      t1.reversed(!t1.reversed());
    };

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
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/countries">Countries</Link>
                </li>
                <li>
                  <Link href="/indicators">Indicators</Link>
                </li>
                <li>
                  {/* More */}
                  {/* <AccordionDemo /> */}
                </li>
                <li>
                  <Link href="/about">More</Link>
                </li>
                <li>
                  <Link href="/about">Contact us</Link>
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
