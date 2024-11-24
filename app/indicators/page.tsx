"use client";
import React, { useEffect, useState } from "react";
import style from "./Indicators.module.scss";

const Indicators = () => {
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth", // for a smooth scrolling effect
      });
    };
    scrollToTop();
  }, []);

  const [currentView, setCurrentView] = useState("All");

  return (
    <div className={style.container}>
      <div className={style.content}>
        <div className={style.top}>
          <h1>Indicators</h1>
          <p className="text-gray-600 mb-8">
            Browse the various ADFI indicators to access detailed data for all
            countries corresponding to your selected indicator.
          </p>
          <div className={style.tabs}>
            <div
              className={style.tab}
              onClick={() => setCurrentView("Socio-economic")}
            >
              Socio-Economic Overview
            </div>
            <div
              className={style.tab}
              onClick={() => setCurrentView("Digital")}
            >
              Digital Infrastructure
            </div>
            <div
              className={style.tab}
              onClick={() => setCurrentView("Financial")}
            >
              Financial inclusion
            </div>
            <div
              className={style.tab}
              onClick={() => setCurrentView("Payments")}
            >
              Payments
            </div>
            <div className={style.tab} onClick={() => setCurrentView("Policy")}>
              Policy & Regulations
            </div>
            <div
              className={style.tab}
              onClick={() => setCurrentView("Development")}
            >
              MSME Development
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Indicators;
