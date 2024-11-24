"use client";
import React, { useEffect, useState } from "react";
import style from "./Country.module.scss";

import CreatableSelect from "react-select/creatable";
import MultiTagInput from "./MultiInput";
import SearchMultiTagInput from "./MultiSearchCustom";
import { useParams } from "next/navigation";
import { capitalizeFirstLetter } from "@/app/utils/format";
import Link from "next/link";
import axios from "axios";
//import Chart from "./Chart.svg";

const SingleCountry = () => {
  const param = useParams()?.countryName.toString();
  const currentCountry = capitalizeFirstLetter(param);
  //console.log("currentCountry", currentCountry);

  const [currentView, setCurrentView] = useState("All");

  const [placeText, setPlaceText] = useState(
    "Search and compare indicators across Africa, between countries, and more"
  );

  const fetchCountryData = async () => {
    try {
      const response = await axios(
        `https://adfiportal.online/api/group/socio_economic_overview?title=${currentCountry} 2023`
      );
      console.log("res>", response);
    } catch (err: any) {
      console.log("error", err);
    }
  };

  useEffect(() => {
    fetchCountryData();
  }, []);

  // const router = useRouter();
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.top}>
            <div className={style.searchContainer}>
              {/* <MultiTagInput /> */}
              <SearchMultiTagInput
                currentCountry={currentCountry}
                //  placeText={placeText}
                // setPlaceText={setPlaceText}
              />
            </div>
            <div className={style.title}>
              <div>
                <h2>{currentCountry}</h2>
                <p>Data availability: 98 / 104 metrics available (94.23%)</p>
              </div>
              <Link
                href="https://www.adfi.org/news-resources/projects"
                target="_blank"
                className={style.titleBtn}
              >
                <button>See ADFI's work</button>
              </Link>
            </div>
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
              <div
                className={style.tab}
                onClick={() => setCurrentView("Policy")}
              >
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

          <div className="flex mt-6">
            <div className={style.info}>
              <div className={style.tablesBox}>
                {(currentView === "All" ||
                  currentView === "Socio-economic") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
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
                      <div className={style.tableItem}>
                        <p>Population size</p>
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
                      <div className={style.tableItem}>
                        <p>GDP per capita (constant 2015 US$)</p>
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
                      <div className={style.tableItem}>
                        <p>Measure of data connectivity</p>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}

                {(currentView === "All" || currentView === "Digital") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
                    <h3>Digital Infrastructure</h3>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}

                {(currentView === "All" || currentView === "Financial") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
                    <h3>Financial Inclusion</h3>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}

                {(currentView === "All" || currentView === "Payments") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
                    <h3>Payments</h3>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}

                {(currentView === "All" || currentView === "Policy") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
                    <h3>Policy & Regulations</h3>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}

                {(currentView === "All" || currentView === "Development") && (
                  <div
                    className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                  >
                    <h3>MSME Development</h3>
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
                      {/* <div className={style.line}></div> */}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className={style.sideBar}>
              <div className={style.downloadBox}>
                <div className="flex cursor-pointer">
                  <svg
                    width="25"
                    height="24"
                    viewBox="0 0 25 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clip-rule="evenodd"
                      d="M12.5 2.25C12.6989 2.25 12.8897 2.32902 13.0303 2.46967C13.171 2.61032 13.25 2.80109 13.25 3V14.69L16.47 11.47C16.5387 11.3963 16.6215 11.3372 16.7135 11.2962C16.8055 11.2552 16.9048 11.2332 17.0055 11.2314C17.1062 11.2296 17.2062 11.2482 17.2996 11.2859C17.393 11.3236 17.4778 11.3797 17.549 11.451C17.6203 11.5222 17.6764 11.607 17.7141 11.7004C17.7518 11.7938 17.7704 11.8938 17.7686 11.9945C17.7668 12.0952 17.7448 12.1945 17.7038 12.2865C17.6628 12.3785 17.6037 12.4613 17.53 12.53L13.03 17.03C12.8894 17.1705 12.6988 17.2493 12.5 17.2493C12.3012 17.2493 12.1106 17.1705 11.97 17.03L7.47 12.53C7.39631 12.4613 7.33721 12.3785 7.29622 12.2865C7.25523 12.1945 7.23319 12.0952 7.23141 11.9945C7.22963 11.8938 7.24816 11.7938 7.28588 11.7004C7.3236 11.607 7.37974 11.5222 7.45096 11.451C7.52218 11.3797 7.60701 11.3236 7.7004 11.2859C7.79379 11.2482 7.89382 11.2296 7.99452 11.2314C8.09523 11.2332 8.19454 11.2552 8.28654 11.2962C8.37854 11.3372 8.46134 11.3963 8.53 11.47L11.75 14.69V3C11.75 2.80109 11.829 2.61032 11.9697 2.46967C12.1103 2.32902 12.3011 2.25 12.5 2.25ZM3.5 15.75C3.69891 15.75 3.88968 15.829 4.03033 15.9697C4.17098 16.1103 4.25 16.3011 4.25 16.5V18.75C4.25 19.1478 4.40804 19.5294 4.68934 19.8107C4.97064 20.092 5.35218 20.25 5.75 20.25H19.25C19.6478 20.25 20.0294 20.092 20.3107 19.8107C20.592 19.5294 20.75 19.1478 20.75 18.75V16.5C20.75 16.3011 20.829 16.1103 20.9697 15.9697C21.1103 15.829 21.3011 15.75 21.5 15.75C21.6989 15.75 21.8897 15.829 22.0303 15.9697C22.171 16.1103 22.25 16.3011 22.25 16.5V18.75C22.25 19.5456 21.9339 20.3087 21.3713 20.8713C20.8087 21.4339 20.0456 21.75 19.25 21.75H5.75C4.95435 21.75 4.19129 21.4339 3.62868 20.8713C3.06607 20.3087 2.75 19.5456 2.75 18.75V16.5C2.75 16.3011 2.82902 16.1103 2.96967 15.9697C3.11032 15.829 3.30109 15.75 3.5 15.75Z"
                      fill="#213738"
                    />
                  </svg>
                  <p
                    className=" ml-2 text-green-950"
                    style={{ fontSize: "20px" }}
                  >
                    Download
                  </p>
                </div>
                <div className={style.downloadLinks}>
                  <p>CSV</p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p>XML</p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p>Excel</p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p>PNG</p>
                </div>
              </div>
              <div className={style.explore}>
                <p
                  className=" text-green-950"
                  style={{ fontSize: "20px", fontWeight: "500" }}
                >
                  Explore popular indicators
                </p>
                <ul>
                  <li>Population size</li>
                  <li>GDP per capita (constant 2015 US$)</li>
                  <li>Access to electricity (% of population)</li>
                  <li>Measure of data connectivity</li>
                  <li>Mobile money regulatory index</li>
                  <li>Financial inclusion strategy</li>
                  <li>Number of ATMs</li>
                  <li>Total number of active agents</li>
                  <li>Ownership of debit / credit cards</li>
                  <li>Measure of data connectivity</li>
                  <li>Number of POS machines</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleCountry;
