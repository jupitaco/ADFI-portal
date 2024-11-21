"use client";
import React from "react";
import style from "./Country.module.scss";

import CreatableSelect from "react-select/creatable";
import MultiTagInput from "./MultiInput";

const SingleCountry = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.top}>
            <div className={style.searchBox}>
              <MultiTagInput />
            </div>
            <div className={style.title}>
              <h2>Morocco</h2>
              <p>Data availability: 98 / 104 metrics available (94.23%)</p>
            </div>
            <div className={style.tabs}>
              <div className={style.tab}>Socio-Economic Overview</div>
              <div className={style.tab}>Digital Infrastructure</div>
              <div className={style.tab}>Financial inclusion</div>
            </div>
          </div>

          <div className="flex mt-6">
            <div className={style.info}>
              <div className={style.tablesBox}>
                <div className={style.tableBox}>
                  <h3>Socio-Economic Overview</h3>
                  <div className={style.table}>
                    <div className={style.tableTop}>
                      <p>Indicator</p>
                      <p>Most recent year</p>
                      <p>Value</p>
                      <p>Trend</p>
                    </div>
                    <div className={style.tableItem}>
                      <p>Access to electricity (% of population)</p>
                      <p>2024</p>
                      <p>2.5 Million</p>
                      <div className={style.chart}>
                        <svg
                          width="178"
                          height="91"
                          viewBox="0 0 178 91"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="0.0944509"
                            y="0.0944509"
                            width="177.811"
                            height="90.8111"
                            rx="1.90555"
                            fill="#F9F9F9"
                          />
                          <rect
                            x="0.0944509"
                            y="0.0944509"
                            width="177.811"
                            height="90.8111"
                            rx="1.90555"
                            stroke="#DEE6ED"
                            stroke-width="0.188902"
                          />
                          <line
                            x1="9.63477"
                            y1="7.65079"
                            x2="174.357"
                            y2="7.65079"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="17.8515"
                            x2="174.357"
                            y2="17.8515"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="28.0522"
                            x2="174.357"
                            y2="28.0522"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="38.2529"
                            x2="174.357"
                            y2="38.2529"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="48.4536"
                            x2="174.357"
                            y2="48.4536"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="58.6543"
                            x2="174.357"
                            y2="58.6543"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="68.855"
                            x2="174.357"
                            y2="68.855"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <line
                            x1="9.63477"
                            y1="79.0557"
                            x2="174.357"
                            y2="79.0557"
                            stroke="#E9E9E9"
                            stroke-width="0.188902"
                            stroke-dasharray="0.76 0.76"
                          />
                          <path
                            d="M9.87402 77.4745C59.0499 52.7148 122.22 17.6624 174.356 12.751"
                            stroke="#367347"
                            stroke-width="0.908255"
                            stroke-dasharray="1.89 1.89"
                          />
                          <path
                            d="M9.87402 77.4745C59.0499 52.7148 122.22 17.6624 174.356 12.751"
                            stroke="#367347"
                            stroke-width="0.908255"
                            stroke-dasharray="0.38 0.38"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className={style.line}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className={style.sideBar}>
              <div className="">
                <p>Download</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleCountry;
