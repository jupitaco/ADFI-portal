"use client";
import React, { use, useContext, useEffect, useRef, useState } from "react";
import style from "./Country.module.scss";

import SearchMultiTagInput from "./MultiSearchCustom";
import { useParams } from "next/navigation";
import {
  capitalizeFirstLetter,
  capitalizeWords,
  cleanString,
  cleanUrlPath,
  convertFieldName,
  encodeToUrl,
  formatNumber,
  toCamelCase,
} from "@/app/[locale]/utils/format";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  customPublicRequest,
  publicRequest,
} from "@/app/[locale]/utils/requestMethods";
import { CircularProgress } from "@mui/material";

import {
  exportToCSV,
  exportToExcel,
  exportToPNG,
  exportToXML,
} from "@/app/[locale]/utils/exports";
import { useLocale, useTranslations } from "next-intl";

import DataTableSingle from "./DataTableSingle";
import DataTableMulti from "./DataTableMulti";
import { IndicatorContext } from "../../context/IndicatorContext";
import { Link, useRouter } from "@/i18n/routing";
import { exportCompAsPNG } from "../../indicator/exports";
import { CountryContext } from "../../context/CountryContext";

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
  const g = useTranslations("General");
  const t = useTranslations("SingleCountry");
  const currentCountry = capitalizeFirstLetter(param);
  const [secondCountry, setSecondCountry] = useState<any>("");
  const [isLoading, setIsLoading] = useState(true);
  //
  const [countryOneFull, setCountryOneFull] = useState<any>();

  // export groups
  const [socialExport, setSocialExport] = useState<any>();
  const [digitalExport, setDigitalExport] = useState<any>();
  const [financialExport, setFinancialExport] = useState<any>();
  const [paymentExport, setPaymentExport] = useState<any>();
  const [policyExport, setPolicyExport] = useState<any>();
  const [MsmeExport, setMsmeExport] = useState<any>();

  const [currentView, setCurrentView] = useState("All");
  const [placeText, setPlaceText] = useState(t(`placeHolder`));
  const [tags, setTags] = useState<SearchResult[]>([]);
  const [exportData, setExportData] = useState<any>([]);
  const [currentLang, setCurrentLang] = useState<any>("english");
  const [indicatorsList, setIndicatorsList] = useState<any>([]);

  const sidebarRef = useRef<HTMLDivElement>(null);

  const countryMain = `${currentCountry.replaceAll("_", " ")} `;
  const countryFormat = capitalizeWords(countryMain);
  const secondCountryMain = `${secondCountry?.replaceAll("_", " ")} `;

  const [CountryState] = useContext(CountryContext);
  //console.log("CountryState", CountryState);
  const countryObj: any =
    typeof window !== "undefined"
      ? localStorage.getItem("selectedCountry")
      : null;
  const parsedd = JSON.parse(countryObj);
  console.log("countryObj", parsedd?.french);

  const [countries, setCountries] = useState([
    //convertFieldName(countryFormat.trim()) || "Nigeria",
    parsedd?.englishName,
  ]);

  // function consolidateIndicators(inputData: any) {
  //   inputData.forEach((countryData: any, countryIndex: number) => {
  //     Object.keys(countryData.groups).forEach((groupName) => {
  //       // Check if group data is an array
  //       const groupData = countryData.groups[groupName];

  //       if (!Array.isArray(groupData)) {
  //         console.error(
  //           `Group data for ${groupName} is not an array:`,
  //           groupData
  //         );
  //         return; // Skip this group since it is not valid
  //       }

  //       // Consolidate all entries into one indicators array
  //       const consolidatedIndicators = groupData.map((entry: any) => {
  //         return {
  //           year: entry.year,
  //           ...entry.indicators,
  //         };
  //       });

  //       // Replace the group data with the consolidated indicators array
  //       countryData.groups[groupName] = { indicators: consolidatedIndicators };
  //     });
  //   });
  // }

  // function convertGroupsToYearlyDataDynamic(data: any[]) {
  //   // return data.map((countryData) => {
  //   //   const transformedGroups = Object.keys(countryData.groups).reduce(
  //   //     (acc: any, groupName) => {
  //   //       const groupData = countryData.groups[groupName];

  //   //       // Transform the group data
  //   //       const transformedData = Object.keys(groupData).map((year) => {
  //   //         const cleanedData = Object.fromEntries(
  //   //           Object.entries(groupData[year]).map(([key, value]) => [
  //   //             key,
  //   //             cleanValue(value),
  //   //           ])
  //   //         );

  //   //         return {
  //   //           title: `${countryData.country}-${year}`,
  //   //           //year: year,
  //   //           ...cleanedData,
  //   //         };
  //   //       });

  //   //       // Include the transformed data in the group
  //   //       acc[groupName] = transformedData;
  //   //       return acc;
  //   //     },
  //   //     {}
  //   //   );

  //   //   return {
  //   //     ...countryData,
  //   //     groups: transformedGroups,
  //   //   };
  //   // });

  //   return data.map((countryData) => {
  //     const transformedGroups = Object.keys(countryData.groups).reduce(
  //       (acc: any, groupName) => {
  //         const groupData = countryData.groups[groupName];

  //         // Transform the group data specific to this group
  //         const transformedData = Object.keys(groupData).map((year) => {
  //           const cleanedData = Object.fromEntries(
  //             Object.entries(groupData[year]).map(([key, value]) => [
  //               key,
  //               cleanValue(value),
  //             ])
  //           );

  //           return {
  //             title: `${countryData.country}-${year}`,
  //             //year: year,
  //             ...cleanedData,
  //           };
  //         });

  //         // Assign the transformed data back to the group
  //         acc[groupName] = transformedData;
  //         return acc;
  //       },
  //       {}
  //     );

  //     return {
  //       ...countryData,
  //       groups: transformedGroups,
  //     };
  //   });
  // }

  function convertGroupsToYearlyDataDynamic(data: any[]) {
    return data.map((country) => {
      const { country: countryName, groups } = country;
      const transformedGroups: any = {};

      Object.keys(groups).forEach((groupName) => {
        const groupData: [] = groups[groupName];
        const transformedData: any = [];

        Object.entries(groupData).forEach(([year, indicators]) => {
          // Handle cases where groupData might not be in a consistent format
          if (typeof indicators === "object" && !Array.isArray(indicators)) {
            // Transform indicators into an array of key-value pairs
            const indicatorsArray = Object.entries(indicators).map(
              ([key, value]) => {
                // Clean value: Remove special symbols and leading zeros
                const cleanedValue =
                  typeof value === "string"
                    ? value.replace(/[^\d.]/g, "").replace(/^0+/, "")
                    : value;
                return { key, value: cleanedValue || "" };
              }
            );

            // Create the transformed entry
            const transformedEntry = {
              title: `${countryName}-${year}`,
              year: parseInt(year, 10), // Ensure year is a number
              indicators: indicatorsArray,
            };

            transformedData.push(transformedEntry);
          }
        });

        transformedGroups[groupName] = transformedData;
      });

      return {
        country: countryName,
        groups: transformedGroups,
      };
    });
  }
  type Indicators = {
    [key: string]: string;
  };

  type YearData = {
    year: string;
    indicators: Indicators;
  };

  type GroupData = {
    [groupName: string]: YearData[];
  };

  type CountryData = {
    country: string;
    groups: GroupData;
  };

  type TransformedData = {
    title: string;
    [key: string]: string;
  };

  type EnhancedGroupData = {
    original: YearData[];
    transformed: TransformedData[];
  };

  type EnhancedCountryData = {
    country: string;
    groups: {
      [groupName: string]: EnhancedGroupData;
    };
  };

  function transformDataWithOriginal(
    inputData: CountryData[]
  ): EnhancedCountryData[] {
    return inputData.map((countryData) => {
      const enhancedGroups: { [groupName: string]: EnhancedGroupData } = {};

      // Process each group separately
      for (const [groupName, groupData] of Object.entries(countryData.groups)) {
        const transformedGroupData: TransformedData[] = [];

        // Transform data for this group
        for (const yearData of groupData) {
          const title = `${countryData.country}-${yearData.year}`;

          const transformedEntry: TransformedData = {
            title,
            ...yearData.indicators,
          };

          transformedGroupData.push(transformedEntry);
        }

        // Sort transformed data by title
        transformedGroupData.sort((a, b) => a.title.localeCompare(b.title));

        // Store both original and transformed data for this group
        enhancedGroups[groupName] = {
          original: groupData,
          transformed: transformedGroupData,
        };
      }

      return {
        country: countryData.country,
        groups: enhancedGroups,
      };
    });
  }

  const processFields = (data: any) => {
    function cleanValue(value: any): any {
      if (typeof value === "string") {
        // Remove special symbols and leading zeros
        return value
          .replace(/[^0-9.]/g, "") // Remove non-numeric characters except dots
          .replace(/^0+/, ""); // Remove leading zeros
      }
      return value; // Return the value unchanged if it's not a string
    }

    // Sort by year descending first
    const sortedData = [...data].sort((a, b) => {
      const yearA = parseInt(a.title.split("-")[1]);
      const yearB = parseInt(b.title.split("-")[1]);
      return yearB - yearA;
    });

    // Get all possible field names from all entries
    const fieldNames = new Set<string>();
    sortedData.forEach((entry) => {
      Object.keys(entry).forEach((key) => {
        if (key !== "title") {
          fieldNames.add(key);
        }
      });
    });

    // Convert Set to Array
    const uniqueFieldNames = Array.from(fieldNames);

    // Process each field
    return uniqueFieldNames.map((fieldName) => {
      // Find most recent non-empty value and year
      // const recentEntry =
      //   sortedData &&
      //   sortedData.find(
      //     (item) => item[fieldName] && item[fieldName]?.trim() !== ""
      //   );
      const recentEntry =
        Array.isArray(sortedData) &&
        fieldName &&
        sortedData.find(
          (item) =>
            typeof item[fieldName] === "string" ||
            (typeof item[fieldName] === "number" && item[fieldName] !== null) ||
            0 ||
            ""
        );
      const recentYear = recentEntry ? recentEntry.title.split("-")[1] : "";
      const recentValue = recentEntry
        ? cleanValue(recentEntry[fieldName]) || ""
        : "";

      //console.log("rec field", recentEntry);

      // Get historical data for trend
      const historicalData = sortedData
        .map((item) => ({
          year: item.title.split("-")[1],
          value: (item && cleanValue(item[fieldName])) || "0",
        }))
        .slice(1) // Removes the first item (latest data)
        .reverse(); // Reverses the array

      return {
        fieldName: convertFieldName(fieldName),
        recentYear,
        recentValue: formatNumber(recentValue),
        //historicalData,
      };
    });
  };

  const indiObj = {
    countries,
    //countries: ["Western_Africa"],
  };

  const indiMutation = useMutation({
    mutationFn: async () =>
      customPublicRequest?.post(
        `adfistreamone/get-all-indicators/by-countries`,
        indiObj
      ),
    onError: (err: any) => {
      console.log("err", err);
    },
    onSuccess: (res: any) => {
      console.log("current data mutation", res?.data);
      setIsLoading(false);
      //const structured = convertGroupsToYearlyDataDynamic(res?.data);
      const structured = transformDataWithOriginal(res?.data);
      console.log("structured>>", structured);
      setCountryOneFull(structured);
      const exportedData =
        secondCountry === ""
          ? processFields(
              structured[0]?.groups?.socio_economic_overview?.transformed
            )
          : [
              ...processFields(
                structured[0]?.groups?.socio_economic_overview?.transformed
              ),
              ...processFields(
                structured[1]?.groups?.socio_economic_overview?.transformed
              ),
            ];

      // console.log("exportData>>", exportData);

      setExportData(exportedData);
    },
  });

  console.log("exportData>>", exportData);

  // currentView === "Policy" &&
  //   console.log(
  //     "policy 1",
  //     countryOneFull[0]?.groups?.policy_and_regulation?.transformed
  //   );
  // currentView === "Policy" &&
  //   console.log(
  //     "policy 2",
  //     countryOneFull[1]?.groups?.policy_and_regulation?.transformed
  //   );

  useEffect(() => {
    //alert("run");
    indiMutation.mutate();
  }, [indiMutation.mutate, secondCountry]);

  useEffect(() => {
    if (tags.length > 1) {
      //console.log("second country", tags[1]?.title);
      setSecondCountry(tags[1]?.title);

      setCountries((prevCountries) => [
        ...prevCountries,
        capitalizeWords(tags[1]?.title),
      ]);
    } else {
      setSecondCountry("");
    }
  }, [tags]);

  const countryOneTitle = countryMain;

  // Exports
  const handleView = (view: string) => {
    setCurrentView(view);
    if (secondCountry !== "") {
      const socioResult = [
        ...processFields(
          countryOneFull[0]?.groups?.socio_economic_overview?.transformed
        ),
        ...processFields(
          countryOneFull[1]?.groups?.socio_economic_overview?.transformed
        ),
      ];
      setSocialExport(socioResult);

      const financialResult = [
        ...processFields(
          countryOneFull[0]?.groups?.financial_overview?.transformed
        ),
        ...processFields(
          countryOneFull[1]?.groups?.financial_overview?.transformed
        ),
      ];
      setFinancialExport(financialResult);

      const digitalResult = [
        ...processFields(
          countryOneFull[0]?.groups?.digital_overview?.transformed
        ),
        ...processFields(
          countryOneFull[1]?.groups?.digital_overview?.transformed
        ),
      ];
      setDigitalExport(digitalResult);

      const policyResult = [
        ...processFields(
          countryOneFull[0]?.groups?.policy_overview?.transformed
        ),
        ...processFields(
          countryOneFull[1]?.groups?.policy_overview?.transformed
        ),
      ];
      setPolicyExport(policyResult);

      const msmeResult = [
        ...processFields(countryOneFull[0]?.groups?.msme_overview?.transformed),
        ...processFields(countryOneFull[1]?.groups?.msme_overview?.transformed),
      ];
      setMsmeExport(msmeResult);
    } else {
      setSocialExport(
        processFields(
          countryOneFull[0]?.groups?.socio_economic_overview?.transformed
        )
      );
      setFinancialExport(
        processFields(
          countryOneFull[0]?.groups?.financial_overview?.transformed
        )
      );
      setDigitalExport(
        processFields(countryOneFull[0]?.groups?.digital_overview?.transformed)
      );
      setPolicyExport(
        processFields(countryOneFull[0]?.groups?.policy_overview?.transformed)
      );
      setMsmeExport(
        processFields(countryOneFull[0]?.groups?.msme_overview?.transformed)
      );
    }
    if (view === "Socio-economic") {
      setExportData(socialExport);
    } else if (view === "Financial") {
      setExportData(financialExport);
    } else if (view === "Msme") {
      setExportData(MsmeExport);
    } else if (view === "Policy") {
      setExportData(policyExport);
    } else if (view === "Digital") {
      setExportData(digitalExport);
    }
  };

  const locale = useLocale();
  useEffect(() => {
    if (locale === "en") {
      setCurrentLang("english");
      // setCurrentLang2("english");
    } else if (locale === "fr") {
      setCurrentLang("french");
      // setCurrentLang2("french");
    } else if (locale === "pt") {
      setCurrentLang("portuguese");
      // setCurrentLang2("portuguese");
    }
  }, [locale]);

  // const indQuery = useQuery({
  //   queryKey: ["indicatorsGrouped"],
  //   queryFn: async () =>
  //     await customPublicRequest
  //       .get(`adfistreamone/indicators-ids-names/sorted`)
  //       .then((res: any) => {
  //         return res?.data;
  //       }),
  // });
  //console.log("indi query", indQuery?.data);

  // function combineSubItems(data: any) {
  //   // Combine all the sub-items into a single array
  //   const combinedArray = Object.values(data).flat();
  //   return combinedArray;
  // }

  const indiQuery = useQuery({
    queryKey: ["afrFive"],
    queryFn: async () =>
      await customPublicRequest
        .get(`/adfistreamone/indicator-search/top-five`)
        .then((res: any) => {
          return res?.data;
        }),
  });
  //console.log("indi query", indiQuery?.data);

  useEffect(() => {
    setIndicatorsList(indiQuery?.data);
  }, [indiQuery?.data]);

  const [indicatorState, setIndicatorState] = useContext<any>(IndicatorContext);
  const router = useRouter();

  // const indicatorSelect = (indicator: any) => {
  //   // setIndicatorState({
  //   //   ...indicatorState,
  //   //   title: convertFieldName(indicator).replace(/\//g, "_"),
  //   // });
  //   //localStorage.setItem("currentIndicator", convertFieldName(indicator));
  //   console.log("indicator ><", indicator);
  //   const indiObj = {
  //     english: indicator?.indicator,
  //     french: indicator?.description?.french_indicator_name,
  //     portuguese: indicator?.description?.portuguese_indicator_name,
  //   };
  //   localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
  //   router.push(
  //     `/indicator/${
  //       indicator?.indicator &&
  //       cleanUrlPath(convertFieldName(indicator?.indicator).replace(/\//g, "_"))
  //     }` as "/indicator/:slug"
  //   );
  // };

  return (
    <>
      <div className={style.container}>
        {/* <ExportableReport /> */}

        <div className={style.content}>
          <div className={style.top} id="topBar">
            <div className={style.searchContainer}>
              <SearchMultiTagInput
                currentCountry={
                  locale === "en"
                    ? parsedd?.englishName
                    : locale === "fr"
                    ? parsedd?.french
                    : locale === "pt"
                    ? parsedd?.portuguese
                    : ""
                }
                tags={tags}
                setTags={setTags}
                placeText={placeText}
                setPlaceText={setPlaceText}
                //Search and compare indicators between countries across Africa.
                countries={countries}
                setCountries={setCountries}
              />
            </div>
            <div className={style.title}>
              <div>
                <h2>
                  {/* {CountryState?.en} */}
                  {locale === "en"
                    ? parsedd && capitalizeWords(parsedd?.englishName)
                    : locale === "fr"
                    ? parsedd?.french
                    : locale === "pt"
                    ? parsedd?.portuguese
                    : ""}
                  {/* {convertFieldName(capitalizeWords(countryOneTitle))} */}
                  {secondCountry !== "" ? ", " + secondCountry : ""}
                </h2>
                {/* <p>Data availability: 98 / 104 metrics available (94.23%)</p> */}
              </div>
              <a
                href="https://www.adfi.org/news-resources/projects"
                target="_blank"
                className={style.titleBtn}
              >
                <button>{t("seeWork")}</button>
              </a>
            </div>
            <div className={style.tabs}>
              <div className={style.tab} onClick={() => handleView("All")}>
                {t("all")}
              </div>
              <div
                className={style.tab}
                //onClick={() => setCurrentView("Socio-economic")}
                onClick={() => handleView("Socio-economic")}
              >
                {t("socio")}
              </div>
              <div className={style.tab} onClick={() => handleView("Digital")}>
                {t("dig")}
              </div>
              <div
                className={style.tab}
                onClick={() => handleView("Financial")}
              >
                {t("fin")}
              </div>
              {/* <div
                  className={style.tab}
                  onClick={() => handleView("Payments")}
                >
                  Payments
                </div> */}
              <div className={style.tab} onClick={() => handleView("Policy")}>
                {t("pol")}
              </div>
              <div
                className={style.tab}
                onClick={() => handleView("Development")}
              >
                {t("msm")}
              </div>
            </div>
          </div>
          {isLoading || indiMutation.isPending ? (
            <div className={style.loadingBx}>
              <CircularProgress color="inherit" size="50px" />
              <p className="mt-4"> {g("load")}</p>
            </div>
          ) : (
            <div className="flex mt-6 relative">
              <div className={style.info}>
                <div className={style.tablesBox} id="countryTable">
                  {(currentView === "All" ||
                    currentView === "Socio-economic") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>{t("socio")}</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.socio_economic_overview
                              ?.transformed
                          }
                          data2={
                            countryOneFull &&
                            countryOneFull[1]?.groups?.socio_economic_overview
                              ?.transformed
                          }
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle
                          data={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.socio_economic_overview
                              ?.transformed
                          }
                          //data={countryOneSocial}
                        />
                      )}
                    </div>
                  )}

                  {(currentView === "All" || currentView === "Digital") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>{t("dig")}</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.digital_infrastructure
                              ?.transformed
                          }
                          data2={
                            countryOneFull &&
                            countryOneFull[1]?.groups?.digital_infrastructure
                              ?.transformed
                          }
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle
                          data={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.digital_infrastructure
                              ?.transformed
                          }
                        />
                      )}
                    </div>
                  )}

                  {(currentView === "All" || currentView === "Financial") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>{t("fin")}</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.financial_inclusion
                              ?.transformed
                          }
                          data2={
                            countryOneFull &&
                            countryOneFull[1]?.groups?.financial_inclusion
                              ?.transformed
                          }
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle
                          data={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.financial_inclusion
                              ?.transformed
                          }
                        />
                      )}
                    </div>
                  )}

                  {/* {(currentView === "All" || currentView === "Payments") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>Payments</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={countryOnePayments}
                          data2={countryTwoPayment}
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle data={countryOnePayments} />
                      )}
                    </div>
                  )} */}

                  {(currentView === "All" || currentView === "Policy") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>{t("pol")}</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.policy_and_regulation
                              ?.transformed
                          }
                          data2={
                            countryOneFull &&
                            countryOneFull[1]?.groups?.policy_and_regulation
                              ?.transformed
                          }
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle
                          data={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.policy_and_regulation
                              ?.transformed
                          }
                        />
                      )}
                    </div>
                  )}

                  {(currentView === "All" || currentView === "Development") && (
                    <div
                      className={`animate__animated animate__fadeInUp ${style.tableBox}`}
                    >
                      <h3>{t("msm")}</h3>
                      {secondCountry !== "" ? (
                        <DataTableMulti
                          data1={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.msme_development
                              ?.transformed
                          }
                          data2={
                            countryOneFull &&
                            countryOneFull[1]?.groups?.msme_development
                              ?.transformed
                          }
                          country1Name={countryOneTitle}
                          country2Name={secondCountry}
                        />
                      ) : (
                        <DataTableSingle
                          data={
                            countryOneFull &&
                            countryOneFull[0]?.groups?.msme_development
                              ?.transformed
                          }
                        />
                      )}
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
                      {t("dLoad")}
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

                    {/* <p onClick={() => exportToPNG(exportData)}>PNG</p> */}
                    <p
                      onClick={() =>
                        exportCompAsPNG("countryTable", "tableData.png")
                      }
                    >
                      PNG
                    </p>
                  </div>
                </div>
                <div className={style.explore}>
                  <p
                    className=" text-green-950"
                    style={{ fontSize: "20px", fontWeight: "500" }}
                  >
                    {t("explore")}
                  </p>
                  <ul>
                    {indicatorsList?.map((result: any) => (
                      <li key={result?.indicator}>
                        <Link
                          style={{ cursor: "pointer" }}
                          // onClick={() => indicatorSelect(result)}
                          href={
                            `/indicator/${encodeToUrl(
                              result?.indicator
                            )}` as "/indicator/:slug"
                          }
                        >
                          {/* {result && convertFieldName(result?.[currentLang])} */}
                          {locale === "en"
                            ? convertFieldName(result?.indicator)
                            : locale === "fr"
                            ? convertFieldName(
                                result?.description?.french_indicator_name
                              )
                            : convertFieldName(
                                result?.description?.portuguese_indicator_name
                              )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SingleCountry;
