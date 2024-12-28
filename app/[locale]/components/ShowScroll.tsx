"use client";
import React, { useEffect, useState } from "react";
import style from "@/app/[locale]/Generic.module.scss";
import { useTranslations } from "next-intl";

const ShowScroll = () => {
  const [showScroll, setShowScroll] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", function () {
      let scrollTop = window.scrollX || document.documentElement.scrollTop;
      if (scrollTop > 700) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    });
  }, []);
  const t = useTranslations("General");
  return (
    <div>
      {showScroll && (
        <a className={style.scrollBtn} href="#top">
          <button>
            <svg
              className="mr-1"
              width="10"
              height="12"
              viewBox="0 0 10 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.5409 4.58234L5.00006 1.0415L1.45923 4.58234M5.00006 10.9582V1.14067"
                stroke="#367347"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            {/* Back to top */}
            {t("topBtn")}
          </button>
        </a>
      )}
    </div>
  );
};

export default ShowScroll;
