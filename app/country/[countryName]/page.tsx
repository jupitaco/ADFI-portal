"use client";
import React, { useEffect, useRef, useState } from "react";
import style from "./Country.module.scss";

// import CreatableSelect from "react-select/creatable";
// import MultiTagInput from "./MultiInput";
import SearchMultiTagInput from "./MultiSearchCustom";
import { useParams } from "next/navigation";
import {
  capitalizeFirstLetter,
  cleanString,
  convertFieldName,
  formatNumber,
} from "@/app/utils/format";
import Link from "next/link";

import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "@/app/utils/requestMethods";
import { CircularProgress } from "@mui/material";
//import Chart from "./Chart.svg";
import Chart from "./Chart.svg";
import Chart2 from "./Chart2.svg";
import Image from "next/image";

import green from "./green.svg";
import purple from "./purple.svg";
//import ExportableReport from "./Exports";
import {
  exportToCSV,
  exportToExcel,
  exportToPNG,
  exportToXML,
} from "@/app/utils/exports";

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface CountryData {
  [key: string]: any; // Generic object structure
}

interface CombinedIndicator {
  indicator: string;
  countries: Array<{
    name: string;
    value: number | string;
    year: number;
  }>;
}

const SingleCountry = () => {
  const param = useParams()?.countryName.toString();
  const currentCountry = capitalizeFirstLetter(param);
  const [secondCountry, setSecondCountry] = useState<any>("");
  // second entity tags
  const [countryTwoSocial, setCountryTwoSocial] = useState<any>();
  const [countryTwoDigital, setCountryTwoDigital] = useState<any>();
  const [countryTwoFinancial, setCountryTwoFinancial] = useState<any>();
  const [countryTwoPayment, setCountryTwoPayment] = useState<any>();
  const [countryTwoPolicy, setCountryTwoPolicy] = useState<any>();
  const [countryTwoMsme, setCountryTwoMsme] = useState<any>();
  // combined tags
  const [socialCombined, setSocialCombined] = useState<any>();
  const [digitalCombined, setDigitalCombined] = useState<any>();
  const [financialCombined, setFinancialCombined] = useState<any>();
  const [paymentCombined, setPaymentCombined] = useState<any>();
  const [policyCombined, setPolicyCombined] = useState<any>();
  const [MsmeCombined, setMsmeCombined] = useState<any>();
  // export groups
  const [socialExport, setSocialExport] = useState<any>();
  const [digitalExport, setDigitalExport] = useState<any>();
  const [financialExport, setFinancialExport] = useState<any>();
  const [paymentExport, setPaymentExport] = useState<any>();
  const [policyExport, setPolicyExport] = useState<any>();
  const [MsmeExport, setMsmeExport] = useState<any>();

  const [currentView, setCurrentView] = useState("All");
  const [placeText, setPlaceText] = useState(
    "Search and compare indicators across Africa, between countries, and more"
  );
  const [tags, setTags] = useState<SearchResult[]>([]);
  const [exportData, setExportData] = useState<any>([]);

  const sidebarRef = useRef<HTMLDivElement>(null);
  // Priority 1: Socio and Digital (fetch immediately)

  const countryMain = `${currentCountry.replaceAll("_", " ")} `;
  const countryYear = `${currentCountry.replaceAll("_", " ")} 2023`;
  const countryYear01 = `${currentCountry.replaceAll("_", " ")} 2022`;
  const countryYear21 = `${currentCountry.replaceAll("_", " ")} 2021`;
  const countryYear20 = `${currentCountry.replaceAll("_", " ")} 2020`;
  const secondCountryYear = `${secondCountry?.replaceAll("_", " ")} 2023`;
  const secondCountryYear01 = `${secondCountry?.replaceAll("_", " ")} 2022`;
  const secondCountryYear21 = `${secondCountry?.replaceAll("_", " ")} 2021`;

  // //
  const socialQuery = useQuery({
    queryKey: ["socio_economic_overview"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/socio_economic_overview?title=${countryMain}`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  const socialQueryCountry2 = useQuery({
    queryKey: ["socio_economic_overview_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/socio_economic_overview?title=${secondCountryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  // //

  // //
  const digitalQuery = useQuery({
    queryKey: ["digital"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/digital_infrastructure?title=${countryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  const digitalQuery2 = useQuery({
    queryKey: ["digital_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/digital_infrastructure?title=${secondCountryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  // //

  // Priority 2: Financial and Payments (fetch after Socio and Digital succeed)
  const financialQuery = useQuery({
    queryKey: ["financial"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/financial_inclusion?title=${countryYear01}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!socialQuery.data && !!digitalQuery.data,
  });
  const financialQuery2 = useQuery({
    queryKey: ["financial_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/financial_inclusion?title=${secondCountryYear01}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!socialQueryCountry2.data && !!digitalQuery2.data,
  });

  const paymentQuery = useQuery({
    queryKey: ["payment"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/payments?title=${countryYear21}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!socialQuery.data && !!digitalQuery.data,
  });
  const paymentQuery2 = useQuery({
    queryKey: ["payment_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/payments?title=${secondCountryYear21}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!socialQueryCountry2.data && !!digitalQuery2.data,
  });

  // Priority 3: Policy and MSME (fetch last)
  const policyQuery = useQuery({
    queryKey: ["policy_regulation"],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/policy_and_regulation?title=${countryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!financialQuery.data && !!paymentQuery.data,
  });
  const policyQuery2 = useQuery({
    queryKey: ["policy_regulation_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`api/group/policy_and_regulation?title=${secondCountryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!financialQuery2.data && !!paymentQuery2.data,
  });

  const msmeQuery = useQuery({
    queryKey: ["msme"],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/msme_development?title=${countryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!financialQuery.data && !!paymentQuery.data,
  });
  const msmeQuery2 = useQuery({
    queryKey: ["msme_2", secondCountry],
    queryFn: async () =>
      await publicRequest
        .get(`/api/group/msme_development?title=${secondCountryYear}`)
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!financialQuery2.data && !!paymentQuery2.data,
  });

  useEffect(() => {
    if (tags.length > 1) {
      setSecondCountry(tags[1]?.title);
      //console.log("second country", tags[1]?.title);
      // second country Queries if it exists
    } else {
      setSecondCountry("");
    }
  }, [tags]);

  const isLoading = {
    priority1: socialQuery.isLoading || policyQuery.isLoading,
    priority2: paymentQuery.isLoading || msmeQuery.isLoading,
    priority3: financialQuery.isLoading || digitalQuery.isLoading,
  };

  const countryOneSocial = socialQuery?.data ? socialQuery?.data[0] : {};
  const countryOneDigital = digitalQuery?.data ? digitalQuery?.data[0] : {};
  const countryOneFinancial = financialQuery?.data
    ? financialQuery?.data[0]
    : {};
  const countryOnePayments = paymentQuery?.data ? paymentQuery?.data[0] : {};
  const countryOnePolicy = policyQuery?.data ? policyQuery?.data[0] : {};
  const countryOneMsme = msmeQuery?.data ? msmeQuery?.data[0] : {};

  // Country Two Social
  useEffect(() => {
    setCountryTwoSocial(
      socialQueryCountry2?.data ? socialQueryCountry2?.data[0] : {}
    );
  }, [tags, secondCountry, socialQueryCountry2?.data]);
  useEffect(() => {
    if (countryOneSocial && countryTwoSocial) {
      // console.log("countryOneSocial>>>", countryOneSocial);
      // console.log("countryTwoSocial>>>", countryTwoSocial);

      setSocialCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOneSocial),
            ...Object.keys(countryTwoSocial),
          ])
        )
      );
      // Combine keys from both objects
      // const fields = Array.from(new Set([...Object.keys(data1), ...Object.keys(data2)]));

      // Generate the array of objects
    }
  }, [countryTwoSocial, secondCountry]);

  // Country Two Digital
  useEffect(() => {
    setCountryTwoDigital(digitalQuery2?.data ? digitalQuery2?.data[0] : {});
  }, [tags, secondCountry, digitalQuery2?.data]);
  useEffect(() => {
    if (countryOneDigital && countryTwoDigital) {
      setDigitalCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOneDigital),
            ...Object.keys(countryTwoDigital),
          ])
        )
      );
    }
  }, [countryTwoDigital, secondCountry]);

  // Country Two Financial
  useEffect(() => {
    setCountryTwoFinancial(
      financialQuery2?.data ? financialQuery2?.data[0] : {}
    );
  }, [tags, secondCountry, financialQuery2?.data]);
  useEffect(() => {
    if (countryOneFinancial && countryTwoFinancial) {
      setFinancialCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOneFinancial),
            ...Object.keys(countryTwoFinancial),
          ])
        )
      );
    }
  }, [countryTwoFinancial, secondCountry]);

  // Country Two Payments
  useEffect(() => {
    setCountryTwoPayment(paymentQuery2?.data ? paymentQuery2?.data[0] : {});
  }, [tags, secondCountry, paymentQuery2?.data]);
  useEffect(() => {
    if (countryOnePayments && countryTwoPayment) {
      setPaymentCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOnePayments),
            ...Object.keys(countryTwoPayment),
          ])
        )
      );
    }
  }, [countryTwoPayment, secondCountry]);

  // Country Two Policy
  useEffect(() => {
    setCountryTwoPolicy(policyQuery2?.data ? policyQuery2?.data[0] : {});
  }, [tags, secondCountry, policyQuery2?.data]);
  useEffect(() => {
    if (countryOnePolicy && countryTwoPolicy) {
      setPolicyCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOnePolicy),
            ...Object.keys(countryTwoPolicy),
          ])
        )
      );
    }
    // console.log("policyCombined", policyCombined);
    // console.log("country two policy", countryTwoPolicy);
  }, [countryTwoPolicy, secondCountry]);

  // Country Two MsME
  useEffect(() => {
    setCountryTwoMsme(msmeQuery2.data ? msmeQuery2?.data[0] : {});
  }, [tags, secondCountry, msmeQuery2?.data]);
  useEffect(() => {
    if (countryOneMsme && countryTwoMsme) {
      setMsmeCombined(
        Array.from(
          new Set([
            ...Object.keys(countryOneMsme),
            ...Object.keys(countryTwoMsme),
          ])
        )
      );
    }
  }, [countryTwoMsme, secondCountry]);

  const countryOneTitle = countryOneSocial?.title
    ? cleanString(countryOneSocial?.title)
    : currentCountry;

  //console.log("social and digital", countryOneSocial, socialCombined);

  console.log("socialQ", socialQuery?.data);

  const handleView = (view: string) => {
    setCurrentView(view);
    if (secondCountry !== "") {
      const socialResult = socialCombined
        ? socialCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOneSocial[field] || "N/A",
              countryTwoSocial[field] || "N/A",
            ],
          }))
        : null;
      setSocialExport(socialResult);

      const financialResult = financialCombined
        ? financialCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOneFinancial[field] || "N/A",
              countryTwoFinancial[field] || "N/A",
            ],
          }))
        : null;
      setFinancialExport(financialResult);

      const digitalResult = digitalCombined
        ? digitalCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOneDigital[field] || "N/A",
              countryTwoDigital[field] || "N/A",
            ],
          }))
        : null;
      setDigitalExport(digitalResult);

      const paymentResult = paymentCombined
        ? paymentCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOnePayments[field] || "N/A",
              countryTwoPayment[field] || "N/A",
            ],
          }))
        : null;
      setPaymentExport(paymentResult);

      const policyResult = policyCombined
        ? policyCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOnePolicy[field] || "N/A",
              countryTwoPolicy[field] || "N/A",
            ],
          }))
        : null;
      setPolicyExport(policyResult);

      const msmeResult = MsmeCombined
        ? MsmeCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [
              countryOneMsme[field] || "N/A",
              countryTwoMsme[field] || "N/A",
            ],
          }))
        : null;
      setMsmeExport(msmeResult);
    } else {
      const socialFull = Array.from(
        new Set([...Object.keys(countryOneSocial)])
      );
      const socialResult = socialFull
        ? socialFull?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOneSocial[field] || "N/A"],
          }))
        : null;
      setSocialExport(socialResult);

      const financialFull = Array.from(
        new Set([...Object.keys(countryOneFinancial)])
      );
      const financialResult = financialFull
        ? financialFull?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOneFinancial[field] || "N/A"],
          }))
        : null;
      setFinancialExport(financialResult);

      const digitalFull = Array.from(
        new Set([...Object.keys(countryOneDigital)])
      );
      const digitalResult = digitalCombined
        ? digitalCombined?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOneDigital[field] || "N/A"],
          }))
        : null;
      setDigitalExport(digitalResult);

      const paymentFull = Array.from(
        new Set([...Object.keys(countryOnePayments)])
      );
      const paymentResult = paymentFull
        ? paymentFull?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOnePayments[field] || "N/A"],
          }))
        : null;
      setPaymentExport(paymentResult);

      const policyFull = Array.from(
        new Set([...Object.keys(countryOnePolicy)])
      );
      const policyResult = policyFull
        ? policyFull?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOnePolicy[field] || "N/A"],
          }))
        : null;
      setPolicyExport(policyResult);

      const MsmeFull = Array.from(new Set([...Object.keys(countryOneMsme)]));
      const msmeResult = MsmeFull
        ? MsmeFull?.map((field: string) => ({
            field: convertFieldName(field),
            values: [countryOneMsme[field] || "N/A"],
          }))
        : null;
      setMsmeExport(msmeResult);
    }

    if (view === "All") {
      //setExportData() the array of objects
      //Combine data dynamically
      const allObjects = [
        socialExport,
        digitalExport,
        financialExport,
        paymentExport,
        policyExport,
        MsmeExport,
      ];
      const combinedResult = Object.keys(socialExport).map((key) => ({
        field: key,
        values: allObjects.map((obj) => obj[key]),
      }));
      console.log("combined result", combinedResult);

      // const pillars = [
      //   "Socio-economic overview",
      //   "Digital Infrastructure",
      //   "Financial inclusion",
      //   "Payments",
      //   "Policy & Regulations",
      //   "MSME Development",
      // ];

      // const stackedResult = [
      //   socialExport,
      //   digitalExport,
      //   financialExport,
      //   paymentExport,
      //   policyExport,
      //   MsmeExport,
      // ].map((obj, index) => ({
      //   details: {
      //     pillar: pillars[index],
      //     ...obj,
      //   },
      // }));

      //console.log("stacked result", stackedResult);
      //setExportData(stackedResult);
    } else if (view === "Socio-economic") {
      setExportData(socialExport);
    } else if (view === "Digital") {
      setExportData(digitalExport);
      console.log("digital export>", digitalExport);
    } else if (view === "Financial") {
      setExportData(financialExport);
      console.log("financial export>", financialExport);
    } else if (view === "Payments") {
      setExportData(paymentExport);
      console.log("payment export>", paymentExport);
    } else if (view === "Policy") {
      setExportData(policyExport);
      console.log("policy export>", policyExport);
    } else if (view === "Development") {
      setExportData(MsmeExport);
    }
  };

  return (
    <>
      <div className={style.container}>
        {/* <ExportableReport /> */}

        {isLoading?.priority1 ? (
          <div className={style.loadingBx}>
            <CircularProgress color="inherit" size="50px" />
            <p className="mt-4">Data Loading...</p>
          </div>
        ) : (
          <div className={style.content}>
            <div className={style.top} id="topBar">
              <div className={style.searchContainer}>
                {/* <MultiTagInput /> */}
                <SearchMultiTagInput
                  currentCountry={countryOneTitle}
                  tags={tags}
                  setTags={setTags}
                  placeText={placeText}
                  setPlaceText={setPlaceText}
                />
              </div>
              <div className={style.title}>
                <div>
                  <h2>
                    {countryOneTitle}
                    {secondCountry !== "" ? ", " + secondCountry : ""}
                  </h2>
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
                <div className={style.tab} onClick={() => handleView("All")}>
                  All
                </div>
                <div
                  className={style.tab}
                  //onClick={() => setCurrentView("Socio-economic")}
                  onClick={() => handleView("Socio-economic")}
                >
                  Socio-Economic Overview
                </div>
                <div
                  className={style.tab}
                  onClick={() => handleView("Digital")}
                >
                  Digital Infrastructure
                </div>
                <div
                  className={style.tab}
                  onClick={() => handleView("Financial")}
                >
                  Financial inclusion
                </div>
                <div
                  className={style.tab}
                  onClick={() => handleView("Payments")}
                >
                  Payments
                </div>
                <div className={style.tab} onClick={() => handleView("Policy")}>
                  Policy & Regulations
                </div>
                <div
                  className={style.tab}
                  onClick={() => handleView("Development")}
                >
                  MSME Development
                </div>
              </div>
            </div>

            <div className="flex mt-6 relative">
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
                        {socialCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2023</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOneSocial[value]
                                    ? formatNumber(countryOneSocial[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoSocial[value]
                                      ? formatNumber(countryTwoSocial[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}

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

                        {digitalCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2023</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOneDigital[value]
                                    ? formatNumber(countryOneDigital[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoSocial[value]
                                      ? formatNumber(countryTwoDigital[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}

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
                        {financialCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2022</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2022</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2022</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOneFinancial[value]
                                    ? formatNumber(countryOneFinancial[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoFinancial[value]
                                      ? formatNumber(countryTwoFinancial[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}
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
                        {paymentCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2023</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOnePayments[value]
                                    ? formatNumber(countryOnePayments[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoPayment[value]
                                      ? formatNumber(countryTwoPayment[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}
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
                        {policyCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2023</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOnePolicy[value]
                                    ? formatNumber(countryOnePolicy[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoPolicy[value]
                                      ? formatNumber(countryTwoPolicy[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}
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
                        {MsmeCombined?.slice(1).map((value: any) => (
                          <>
                            <div className={style.tableItem} key={value}>
                              <p>{convertFieldName(value)}</p>
                              {secondCountry !== "" ? (
                                <div className={style.yearsDiv}>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={green}
                                        alt="green"
                                      />
                                      {currentCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                  <div className="flex justify-between">
                                    <p className="flex">
                                      <Image
                                        className="mr-1"
                                        src={purple}
                                        alt="purple"
                                      />
                                      {secondCountry} -
                                    </p>
                                    <p>2023</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="mr-8">2023</p>
                              )}

                              <p
                                className={
                                  secondCountry ? style.countryVals : ""
                                }
                              >
                                <span>
                                  {countryOneMsme[value]
                                    ? formatNumber(countryOneMsme[value])
                                    : "N/A"}
                                </span>
                                {secondCountry !== "" && (
                                  <span>
                                    {countryTwoMsme[value]
                                      ? formatNumber(countryTwoMsme[value])
                                      : "N/A"}
                                  </span>
                                )}
                              </p>

                              <div className={style.chart}>
                                <Image
                                  src={secondCountry !== "" ? Chart2 : Chart}
                                  alt="chart"
                                />
                              </div>
                            </div>
                            <div className={style.line}></div>
                          </>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className={style.sideBar} ref={sidebarRef} id="sideBar">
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
                        clipRule="evenodd"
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
                    <p onClick={() => exportToCSV(exportData)}>CSV</p>
                    <svg
                      width="5"
                      height="4"
                      viewBox="0 0 5 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                    </svg>

                    <p onClick={() => exportToXML(exportData)}>XML</p>
                    <svg
                      width="5"
                      height="4"
                      viewBox="0 0 5 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                    </svg>

                    <p onClick={() => exportToExcel(exportData)}>Excel</p>
                    <svg
                      width="5"
                      height="4"
                      viewBox="0 0 5 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                    </svg>

                    <p onClick={() => exportToPNG(exportData)}>PNG</p>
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
        )}
      </div>
    </>
  );
};

export default SingleCountry;
