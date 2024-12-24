"use client";
import React, { useContext, useEffect, useState } from "react";
import style from "./Indicator.module.scss";
import SearchMultiTagInput from "./MultiSearch";
import { CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import {
  capitalizeFirstLetter,
  cleanUrlPath,
  convertFieldName,
  convertLinkUrl,
  formatNumber,
  reverseConvertedFieldnames,
} from "@/app/[locale]/utils/format";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  customPublicRequest,
  publicRequest,
} from "@/app/[locale]/utils/requestMethods";
import { AnimatePresence } from "framer-motion";
import * as Slider from "@radix-ui/react-slider";

import Share from "./share.svg";
import Info from "./info.svg";
import Image from "next/image";
import MapMain from "@/app/[locale]/charts/MapMain";
import MainLineChart from "./charts/MainLineChart";
//import SampleLineChart from "./charts/SampleLineChart";
import MainBarChart from "./charts/MainBarChart";
// import Chart from "./Chart.svg";
// // import ContinentYearDisplay from "./IndiDisplay";
// import SliderOne from "./SliderOne";
// import SliderTwo from "./SliderTwo";
// import SliderThree from "./SliderThree";

import Details from "./modals/Details";
import ShareModal from "./modals/Share";
import Table from "./charts/Table";

import { Line, LineChart, YAxis } from "recharts";
import Link from "next/link";

import {
  exportAsCSV,
  exportAsExcel,
  exportAsPNG,
  exportAsXML,
} from "../exports";
import { logTrace } from "@/app/[locale]/utils/logger";
import ShowScroll from "@/app/[locale]/components/ShowScroll";

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

interface RegionData {
  region: string;
  color: string;
  data: DataPoint[];
}

interface DataPoint {
  year: number;
  value: number;
}

interface Props {
  data: RegionData[];
  continent: string;
}

const SingleIndicator = () => {
  const [tags, setTags] = useState<SearchResult[]>([]);
  const [placeText, setPlaceText] = useState(
    "Search and compare indicators across Africa, between countries, and more"
  );
  const [location, setLocation] = useState<any>("Nigeria");
  const [locations, setLocations] = useState<any>([]);
  const [fetchResults, setFetchResults] = useState<any[]>([]);
  const [currentChart, setCurrentChart] = useState<string>("line");
  const [currentModal, setCurrentModal] = useState<string>("none");
  const [isLoading, setIsLoading] = useState(false);
  const [indicatorInfo, setIndicatorInfo] = useState<any>();
  const [chartData, setChartData] = useState<RegionData[]>([]);
  const [barChartData, setBarChartData] = useState<any>([]);
  const [mapData, setMapData] = useState<any>([]);
  const [indiResult, setIndiResult] = useState<any>();
  const param = convertFieldName(useParams()?.indicatorName.toString());
  const currentIndicator = capitalizeFirstLetter(
    convertLinkUrl(convertFieldName(param))
  );

  //const IndicatorTitle = indicatorState?.title;
  const IndicatorTitle =
    typeof window !== "undefined"
      ? localStorage.getItem("currentIndicator")
      : " ";
  // console.log("IndicatorTitle", IndicatorTitle);

  useEffect(() => {
    const sideBar = document.getElementById("sideBar");
    window.addEventListener("scroll", function () {
      let scrollTop = window.scrollX || document.documentElement.scrollTop;
      if (scrollTop > 350) {
        sideBar?.classList.add(style.sticky);
      } else {
        sideBar?.classList.remove(style.sticky);
      }
    });
  }, []);

  //const individualEndpoint = `drupalconnection/indicators/all-groups/search/process-data?keyword=${IndicatorTitle}&title=Africa`;
  const individualEndpoint = `/drupalconnection/indicators/all-groups/search/africa/process-data?keyword=${IndicatorTitle}`;

  // individual fetch
  const individualQuery = useQuery({
    queryKey: ["indivIndicator"],
    queryFn: async () =>
      await customPublicRequest.get(individualEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  //logTrace("indivIndicator >", individualQuery?.data);

  interface YearData2 {
    [year: string]: string;
  }

  interface CategoryData {
    years: YearData2;
  }

  interface InputData {
    [category: string]: CategoryData;
  }

  interface TransformedData {
    year: number;
    countryName: string;
    value: number | null;
  }

  function transformKeywordData(
    data: InputData,
    keyword: string,
    latestLocation: string
  ): TransformedData[] {
    if (!individualQuery?.data) return [];

    // convert keyword back to drupal coded format
    const convertedKeyword: string = reverseConvertedFieldnames(keyword);
    const yearData = data[convertedKeyword]?.years;

    return (
      Object?.entries(yearData || {})
        // Filter out empty values
        .filter(([_, value]) => value !== "")
        .map(([year, value]) => ({
          year: parseInt(year),
          countryName: latestLocation,
          value: parseFloat(value) || null,
        }))
    );
  }

  // Query for additional locations
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const latestLocation = locations?.at(-1) ?? "";
  const encodedLocation = encodeURIComponent(latestLocation).replace(
    /%20/g,
    " "
  );
  //const additionalIndicatorEndpoint = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${encodedLocation}&filter[title][operator]=CONTAINS`;
  const additionalEndpointInd = `drupalconnection/indicators/all-groups/search/process-data?keyword=${IndicatorTitle}&title=${encodedLocation}`;

  // const { data: additionalData } = useQuery({
  //   queryKey: ["multipleIndicators2", locations],
  //   queryFn: async () => {
  //     const response = await fetch(additionalIndicatorEndpoint);
  //     const data = await response.json();
  //     return data.data;
  //   },
  //   enabled: locations.length >= 1, // Only run when locations array has items
  //   // onSettled: (data:any, error:any) => {
  //   //   if (!error) {
  //   //     setFetchResults(prev => [...prev, ...data]);
  //   //   }
  //   // }
  // });
  const additionalQuery = useQuery({
    queryKey: ["multipleIndicators", locations],
    queryFn: async () =>
      await customPublicRequest(additionalEndpointInd).then((res: any) => {
        return res?.data;
      }),
  });

  useEffect(() => {
    if (additionalQuery?.data) {
      //console.log("add1 >", additionalData);
      //console.log("add2 >", additionalQuery?.data);
      // console.log(
      //   "structured",
      //   transformKeywordData(
      //     additionalQuery?.data,
      //     IndicatorTitle?.toLowerCase() || "",
      //     latestLocation
      //   )
      // );
      const structuredData = transformKeywordData(
        additionalQuery?.data,
        IndicatorTitle?.toLowerCase() || "",
        latestLocation
      );

      setFetchResults((prev) => [...prev, structuredData]);
    }
  }, [additionalQuery?.data]);

  // Initialize results with initial (africa) data when it's available
  useEffect(() => {
    if (individualQuery?.data) {
      // console.log("indivIndicator >", individualQuery?.data);
      // console.log("indi Title", IndicatorTitle?.toLowerCase());

      // console.log(
      //   "show",
      //   transformKeywordData(
      //     individualQuery?.data,
      //     IndicatorTitle!.toLowerCase(),
      //     "Africa"
      //   )
      // );
      const res = transformKeywordData(
        individualQuery && individualQuery?.data,
        IndicatorTitle?.toLowerCase() || "",
        "Africa"
      );

      setIndiResult(res);
      const colors: string[] = [
        "#367347",
        "#DE7D1E",
        "#397DC1",
        "#256A3C",
        "#022C47",
      ];

      const transformData = () => {
        const regions: string[] = ["Africa"];

        // Then create the final format for each region
        return regions?.map((region, index) => ({
          region: region,
          color: colors[index % colors.length],
          data: res ? res.slice(0, -1) : [],
        }));
      };
      const formattedData: any = transformData();
      console.log("formattedData >>>>", formattedData);
      setChartData(formattedData);

      const transformedData = (data: any, region = "Africa") => {
        const mostRecentData = data.at(-1);

        return [
          {
            year: mostRecentData?.year, // Most recent year
            region: "Africa", // Default region or provided region
            value: mostRecentData?.value, // Value from the most recent year
            otherData: formattedData[0]?.data, // Original data
          },
        ];
      };

      const barData = transformedData(formattedData[0]?.data);
      //console.log("barData >>>>", barData);
      setBarChartData(barData);
    }
  }, [individualQuery?.data]);

  // const attributesArray = fetchResults.map((array) =>
  //   array.map((item: { attributes: any }) => item.attributes)
  // );

  //useEffect(() => {
  // const regionalData =
  //   attributesArray &&
  //   attributesArray.map((arrayItem) =>
  //     arrayItem
  //       ?.filter((item: any) => {
  //         // Split country and year by first occurrence of a 4-digit number
  //         const regex = /(.*?)(\d{4})$/;
  //         const match = item.title.match(regex);

  //         // If a match is found (country and year were separated correctly)
  //         if (match) {
  //           // Clean country name: trim whitespace and remove dashes
  //           const countryName = match[1].trim().replace(/-/g, ""); // Remove dashes and trim whitespace
  //           const year = match[2]; // Extracted 4-digit year

  //           // console.log("Processing item:", item.title);
  //           // console.log("Extracted countryName:", countryName);
  //           // console.log("Extracted year:", year);

  //           // Check if countryName matches any location (case-insensitive)
  //           //const matchesLocation = locations.some(
  //           //   (location: any) =>
  //           //     countryName.toLowerCase() === location.toLowerCase()
  //           // );
  //           const matchesLocation = locations.some((location: any) => {
  //             //console.log("Comparing:", countryName, "with", location);
  //             return (
  //               countryName.toLowerCase().trim() ===
  //               location.toLowerCase().trim()
  //             );
  //           });

  //           //console.log("Does it match a location?", matchesLocation);

  //           // Return true if it matches a location and has a valid year
  //           return matchesLocation && year;
  //         }

  //         // Return false if no match is found
  //         return false;
  //       })
  //       .sort((a: any, b: any) => {
  //         // Extract year using regex and sort
  //         const regex = /(.*?)(\d{4})$/;
  //         const yearA = parseInt(a.title.match(regex)?.[2] || "0");
  //         const yearB = parseInt(b.title.match(regex)?.[2] || "0");

  //         return yearA - yearB;
  //       })
  //   );

  // console.log("regionalData > 1", regionalData);

  //Process data to handle missing values
  // const processedData =
  //   regionalData &&
  //   regionalData.map((array) =>
  //     //array?.slice(0, -1).map((item: any, index: any) => {
  //     array?.map((item: any, index: any) => {
  //       // Get year from title
  //       const year = item.title.split(/[\s-]+/).pop() || "";
  //       //console.log("year", year);

  //       // Get country name by removing year and any numbers
  //       const countryName = item.title
  //         .split(/[\s-]+/)
  //         .filter((word: string) => isNaN(Number(word)))
  //         .join(" ");
  //       //console.log("countryName", countryName);

  //       const fieldName = `field_${param}`;
  //       let value = parseFloat(item ? item[fieldName] : 0);

  //       if (!value && index > 0) {
  //         value = array[index - 1]?.[`field_${param}`];
  //       }

  //       return {
  //         year,
  //         countryName,
  //         value,
  //       };
  //     })
  //   );
  //processed
  //console.log("processedData > 2", processedData);
  //   if (attributesArray && processedData) {
  //     const colors = ["#367347", "#DE7D1E", "#397DC1", "#256A3C", "#022C47"]; // Add more colors as needed

  //     const formattedData = processedData?.map((array, arrayIndex) => {
  //       // Get country name from first item in array
  //       const countryName = array[0]?.countryName;

  //       // Get color based on array index
  //       const color = colors[arrayIndex % colors.length];

  //       // Format data array with year and value
  //       const data = array.map((item: any) => ({
  //         year: parseInt(item.year),
  //         value: item.value,
  //       }));
  //       //
  //       // console.log("tf data", data);

  //       return {
  //         region: countryName,
  //         color: color,
  //         data: data,
  //       };
  //     });
  //     setChartData(formattedData);
  //     //console.log("formattedData", formattedData);

  //     const barChartDataRe = processedData?.map((array) => {
  //       // Get country name from first item
  //       const countryName = array[0]?.countryName;

  //       // Get most recent entry (last item in array)
  //       const mostRecentData = array[array.length - 1];

  //       //console.log("array <>", array);

  //       return {
  //         country: countryName,
  //         value: mostRecentData?.value,
  //         color: colors[processedData.indexOf(array) % colors.length],
  //         otherData: array,
  //       };
  //     });

  //     //console.log("barChartDataRe >", barChartDataRe);

  //     setBarChartData(barChartDataRe);
  //   }
  // }, [fetchResults, locations]);

  useEffect(() => {
    if (fetchResults) {
      const colors = ["#367347", "#DE7D1E", "#397DC1", "#256A3C", "#022C47"]; // Add more colors as needed

      const formattedData = fetchResults?.map((array, arrayIndex) => {
        // Get country name from first item in array
        const countryName = array[0]?.countryName;

        // Get color based on array index
        const color = colors[arrayIndex % colors.length];

        // Format data array with year and value
        const data = array.map((item: any) => ({
          year: parseInt(item.year),
          value: item.value,
        }));
        //
        // console.log("tf data", data);

        return {
          region: countryName,
          color: color,
          data: data,
        };
      });
      setChartData(formattedData);
      //console.log("formattedData", formattedData);

      const barChartDataRe = fetchResults?.map((array) => {
        // Get country name from first item
        const countryName = array[0]?.countryName;

        // Get most recent entry (last item in array)
        const mostRecentData = array[array.length - 1];

        //console.log("array <>", array);

        return {
          country: countryName,
          value: mostRecentData?.value,
          color: colors[fetchResults.indexOf(array) % colors.length],
          otherData: array,
        };
      });

      //console.log("barChartDataRe >", barChartDataRe);

      setBarChartData(barChartDataRe);
    }
  }, [fetchResults, locations]);

  // Indicator Info
  const infoEndpoint = `jsonapi/node/data_d?filter[field_dir_indicator_name][value]=${currentIndicator.toLowerCase()}&filter[field_dir_indicator_name][case]=false`;
  const indicatorInfoQuery = useQuery({
    queryKey: ["indicatorInfo"],
    queryFn: async () =>
      await publicRequest.get(infoEndpoint).then((res: any) => {
        return res?.data;
      }),
  });

  //console.log("indicatorInfo <>", indicatorInfoQuery?.data);

  useEffect(() => {
    setIndicatorInfo(indicatorInfoQuery?.data?.data[0]?.attributes);
  }, [indicatorInfoQuery?.data]);
  const handleClose = () => {
    setCurrentModal("none");
  };

  // data for tables
  const keywordLower = IndicatorTitle?.toLowerCase();
  const tableEndpoint =
    //"drupalconnection/adfiportal.online/jsonapi/node/countries_regions";
    `drupalconnection/adfiportal.online/jsonapi/node/countries_regions/filter?keyword=${keywordLower}`;

  const tableQuery = useQuery({
    queryKey: ["tableData"],
    queryFn: async () =>
      await customPublicRequest(tableEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  console.log("tableData", tableQuery?.data);
  const tableData = tableQuery?.data ? tableQuery?.data : "";

  // type Attributes = {
  //   [key: string]: any; // Allows any additional dynamic keys
  // };

  // type YearData = {
  //   year: string;
  //   attributes: Attributes;
  // };

  // type CountryData = {
  //   [country: string]: YearData[];
  // };

  // type ProcessedField = {
  //   fieldName: string;
  //   recentYear: string | null;
  //   recentValue: number;
  //   historicalData: { year: string; value: number }[];
  // };

  // function processFields(
  //   data: CountryData,
  //   fieldKey: string
  // ): ProcessedField[] {
  //   const excludedCountries = [
  //     "East African",
  //     "East Africa",
  //     "Southern Africa",
  //     "Africa",
  //     "West Africa",
  //     "Central Africa",
  //   ];

  //   return Object.entries(data)
  //     .filter(([country]) => !excludedCountries.includes(country)) // Exclude specified countries
  //     .map(([country, records]) => {
  //       // Sort records by year in descending order
  //       const sortedRecords = [...records].sort(
  //         (a, b) => parseInt(b.year) - parseInt(a.year)
  //       );

  //       // Find the earliest available record with a valid value for the dynamic key
  //       const earliestAvailableRecord = sortedRecords.find(
  //         (record) =>
  //           record.attributes?.[fieldKey] !== undefined &&
  //           record.attributes?.[fieldKey] !== null
  //       );

  //       const recentYear = earliestAvailableRecord?.year || null;
  //       const recentValue =
  //         earliestAvailableRecord?.attributes?.[fieldKey] !== undefined &&
  //         earliestAvailableRecord?.attributes?.[fieldKey] !== null
  //           ? parseFloat(earliestAvailableRecord.attributes[fieldKey])
  //           : 0;

  //       // Extract historical data
  //       const historicalData = records.map((record) => ({
  //         year: record.year,
  //         value:
  //           record.attributes?.[fieldKey] !== undefined &&
  //           record.attributes?.[fieldKey] !== null
  //             ? parseFloat(record.attributes[fieldKey])
  //             : 0,
  //       }));

  //       return {
  //         fieldName: country,
  //         recentYear,
  //         recentValue,
  //         historicalData,
  //       };
  //     });
  // }

  // // Pass the dynamic key
  // const fieldKey = `field_${param}`;
  // const processedFields = processFields(tableData, fieldKey);

  // console.log("proc", processedFields);

  interface InputYearData {
    year: string;
    attributes: {
      [key: string]: number | null;
    };
  }

  interface TableInputData {
    [country: string]: InputYearData[];
  }

  interface HistoricalDataPoint {
    year: string;
    value: number;
  }

  interface OutputData {
    fieldName: string;
    recentYear: string;
    recentValue: number;
    historicalData: HistoricalDataPoint[];
  }

  function transformCountryData(
    data: TableInputData,
    country: string
  ): OutputData | null {
    console.log("🚀 Starting transformation for:", country);

    const countryData = data[country];
    if (!countryData || countryData.length === 0) {
      console.log("⚠️ No data found for country:", country);
      return null;
    }

    // Get the field name from the first entry's attributes
    const firstEntry = countryData[0];
    const fieldName = Object.keys(firstEntry.attributes)[0];

    console.log("🔑 Detected field name:", fieldName);

    // Filter out entries with null values and sort by year
    const validEntries = countryData
      .filter((entry) => {
        const value = entry.attributes[fieldName];
        const isValid = value !== null && value !== undefined;
        if (!isValid) {
          //console.log("ℹ️ Skipping null/undefined value for year:", entry.year);
        }
        return isValid;
      })
      .sort((a, b) => parseInt(b.year) - parseInt(a.year));

    //console.log("📊 Valid entries for", country, ":", validEntries);

    if (validEntries.length === 0) {
      //console.log("⚠️ No valid values found for country:", country);
      return null;
    }

    // Get most recent entry
    const mostRecent = validEntries[0];

    // Create historical data array
    const historicalData = validEntries.map((entry) => ({
      year: entry.year,
      value: entry.attributes[fieldName] as number,
    }));

    const result = {
      fieldName: country,
      recentYear: mostRecent.year,
      recentValue: mostRecent.attributes[fieldName] as number,
      historicalData,
    };

    //console.log("✅ Transformed data for", country, ":", result);

    return result;
  }
  const processedFields = Object.keys(tableData) // use useffect and useState
    .map((country) => transformCountryData(tableData, country))
    .filter(Boolean);

  //console.log("🎯 Final result:", processedFields);

  const [mapYear, setMapYear] = useState(2010);

  const handleYearChange = (newValue: any) => {
    setMapYear(newValue[0]);
  };

  // data for map
  const mapEndpoint = "/drupalconnection/polygon-geojson/enriched/filter";

  const mapObj = {
    countryNames: locations,
    year: mapYear.toString(),
    title: IndicatorTitle?.toLowerCase(),
  };

  const mapMutation = useMutation({
    mutationFn: async () => customPublicRequest?.post(mapEndpoint, mapObj),
    onError: (err: any) => {
      console.log("err", err);
    },
    onSuccess: (res: any) => {
      //queryClient.invalidateQueries({ queryKey: ["userCourses"] });
      console.log("res>>>1", res?.data);
      setMapData(res?.data);
    },
  });

  useEffect(() => {
    mapMutation.mutate();
    console.log("locations tf?", locations);

    //set map data
  }, [locations, mapYear]);

  const allIndicatorsQuery = useQuery({
    queryKey: ["a_indicators"],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `drupalconnection/indicators/fetch-first-indicators?title="Algeria"`
        )
        .then((res: any) => {
          return res;
        }),
  });

  //console.log("allIndicators", allIndicatorsQuery?.data);

  return (
    <>
      <AnimatePresence mode="wait">
        {currentModal === "Details" ? (
          <Details
            currentIndicator={capitalizeFirstLetter(IndicatorTitle || "")}
            indicatorInfo={indicatorInfo}
            handleClose={handleClose}
          />
        ) : currentModal === "Share" ? (
          <ShareModal
            currentChart={currentChart}
            chartData={chartData}
            currentIndicator={capitalizeFirstLetter(IndicatorTitle || "")}
            handleClose={handleClose}
            location={location}
            param={param}
          />
        ) : (
          ""
        )}
      </AnimatePresence>
      <div className={style.container}>
        <div className={style.content} id="top">
          <div className={style.top} id="topBar">
            <div className={style.searchContainer}>
              <SearchMultiTagInput
                currentCountry={capitalizeFirstLetter(IndicatorTitle || "")}
                tags={tags}
                setTags={setTags}
                locations={locations}
                setLocations={setLocations}
                placeText={placeText}
                setPlaceText={setPlaceText}
              />
            </div>
            {/* <ContinentYearDisplay data={attributesArray} continent={location} /> */}
            <div className={style.title}>
              <div>
                <h2>
                  {capitalizeFirstLetter(IndicatorTitle || "")}
                  {/* {countryOneTitle}
                  {secondCountry !== "" ? ", " + secondCountry : ""} */}
                </h2>
                <p>
                  {indicatorInfo
                    ? indicatorInfo.field_long_definition?.substr(0, 200)
                    : ""}
                  {indicatorInfo &&
                  indicatorInfo.field_long_definition?.length > 200
                    ? "..."
                    : ""}
                </p>
              </div>
            </div>
          </div>
          <ShowScroll />
          <div className=" mt-6 relative">
            <div className={style.info}>
              {isLoading ? (
                <div className={style.loadingBx}>
                  <CircularProgress color="inherit" size="50px" />
                  <p className="mt-4">Data Loading...</p>
                </div>
              ) : (
                <div className={style.chartsBox}>
                  <div className={style.chartsTop}>
                    <div className={style.chartsTabs}>
                      <div
                        onClick={() => setCurrentChart("line")}
                        className={`
                      ${
                        currentChart === "line"
                          ? style.chartsTab + " " + style.tabActive
                          : style.chartsTab
                      } }`}
                      >
                        <p>Line chart</p>
                      </div>
                      <div
                        onClick={() => setCurrentChart("bar")}
                        className={`
                    ${
                      currentChart === "bar"
                        ? style.chartsTab + " " + style.tabActive
                        : style.chartsTab
                    } }`}
                      >
                        <p>Bar chart</p>
                      </div>

                      <div
                        onClick={() => setCurrentChart("map")}
                        className={`
                    ${
                      currentChart === "map"
                        ? style.chartsTab + " " + style.tabActive
                        : style.chartsTab
                    } }`}
                      >
                        <p>Map</p>
                      </div>
                      <div
                        onClick={() => setCurrentChart("table")}
                        className={`
                  ${
                    currentChart === "table"
                      ? style.chartsTab + " " + style.tabActive
                      : style.chartsTab
                  } }`}
                      >
                        <p>View as Table</p>
                      </div>
                    </div>
                    <div className={style.chartsBtns}>
                      <button
                        onClick={() =>
                          currentChart === "line" && setCurrentModal("Share")
                        }
                      >
                        <Image src={Share} alt="share" />
                        Share
                      </button>
                      <button onClick={() => setCurrentModal("Details")}>
                        <Image src={Info} alt="share" />
                        Details
                      </button>
                    </div>
                  </div>
                  {(individualQuery?.isLoading ||
                    !chartData ||
                    chartData.length < 1) && (
                    <div
                      style={{ marginTop: "-20px" }}
                      className={style.loadingBx}
                    >
                      <CircularProgress color="inherit" size="50px" />
                      <p className="mt-4">Data Loading...</p>
                    </div>
                  )}
                  {currentChart === "line" &&
                    chartData &&
                    chartData.length >= 1 &&
                    !individualQuery?.isLoading && (
                      <MainLineChart
                        chartData={chartData}
                        isLoading={isLoading}
                      />
                      // <SampleLineChart
                      //   chartData={chartData}
                      //   isLoading={isLoading}
                      // />
                    )}

                  {currentChart === "bar" &&
                    barChartData &&
                    chartData.length >= 1 && (
                      <>
                        <MainBarChart chartData={barChartData} />
                        <div className={style.chartsBottom}>
                          <div className="w-full max-w-4xl">
                            <div className="relative">
                              <div className="flex items-center">
                                <div className="flex items-center">
                                  <div className="flex items-center text-xs font-normal text-gray-700 ml-10">
                                    <p>{mapYear}</p>
                                  </div>
                                </div>
                                <Slider.Root
                                  defaultValue={[2010]}
                                  min={2010}
                                  max={2023}
                                  step={1}
                                  value={[mapYear]}
                                  onValueChange={handleYearChange}
                                  className="relative flex w-full touch-none select-none items-center h-1 ml-24 mr-12"
                                >
                                  <Slider.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
                                    <Slider.Range className="absolute h-full rounded-full bg-green-700" />
                                  </Slider.Track>
                                  <Slider.Thumb className="block h-4 w-4 rounded-full border bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
                                </Slider.Root>

                                <div className="flex items-center text-xs font-normal text-gray-700 mr-10">
                                  <p>2023</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  {currentChart === "map" && mapData && (
                    <>
                      <MapMain mapData={mapData} />
                      <div className={style.chartsBottom}>
                        <div className="w-full max-w-4xl">
                          <div className="relative">
                            <div className="flex items-center">
                              <div className="flex items-center">
                                <div className="flex items-center text-xs font-normal text-gray-700 ml-10">
                                  <p>{mapYear}</p>
                                </div>
                              </div>

                              <Slider.Root
                                defaultValue={[2010]}
                                min={2010}
                                max={2023}
                                step={1}
                                value={[mapYear]}
                                onValueChange={handleYearChange}
                                className="relative flex w-full touch-none select-none items-center h-1 ml-24 mr-12"
                              >
                                <Slider.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
                                  <Slider.Range className="absolute h-full rounded-full bg-green-700" />
                                </Slider.Track>
                                <Slider.Thumb className="block h-4 w-4 rounded-full border bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
                              </Slider.Root>

                              <div className="flex items-center text-xs font-normal text-gray-700 mr-10">
                                <p>2023</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {currentChart === "table" && chartData && (
                    <Table chartData={chartData} locations={locations} />
                  )}
                </div>
              )}
              <div className={style.tableContainer}>
                <div className={style.titleSm}>
                  <div>
                    <h2>Selected countries and their data</h2>
                    <p>
                      Here is a list of selected countries and their data for
                      the selected indicator.
                    </p>
                  </div>
                </div>
                {/* {tableQuery?.data && ( */}
                {/* <DataTableSingle data={tableQuery?.data?.data} /> */}
                {/* )} */}

                <div className={style.table}>
                  <div className={style.tableTop}>
                    <p>Country</p>
                    <p>Most recent year</p>
                    <p>Value</p>
                    <p>Trend</p>
                  </div>
                  {tableQuery?.isLoading && (
                    <div className={style.loadingBx}>
                      <CircularProgress color="inherit" size="50px" />
                      <p className="mt-4">Data Loading...</p>
                    </div>
                  )}
                  {processedFields &&
                    processedFields.map((field: any, index) => (
                      <div className={style.tableItem} key={index}>
                        <p>{convertFieldName(field.fieldName)}</p>
                        <p>{field.recentYear || "N/A"}</p>
                        <p>
                          {" "}
                          <span>{formatNumber(field.recentValue)}</span>
                        </p>
                        <div className={style.chart}>
                          <LineChart
                            width={100}
                            height={91}
                            data={field.historicalData}
                          >
                            <YAxis hide domain={["auto", "auto"]} />
                            <Line
                              type="natural"
                              dataKey="value"
                              stroke="#367347"
                              dot={false}
                            />
                          </LineChart>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div
              className={style.sticky}
              //id="sideBar"
            >
              <div className={style.downloadBox}>
                <div className="flex cursor-pointer">
                  {/* <svg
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
                  </svg> */}
                  <p
                    className=" ml-2 text-green-950 "
                    style={{ fontSize: "20px" }}
                  >
                    Download
                  </p>
                </div>
                <div className={style.downloadLinks}>
                  <p onClick={() => chartData && exportAsCSV(chartData)}>CSV</p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p onClick={() => chartData && exportAsXML(chartData)}>XML</p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p onClick={() => chartData && exportAsExcel(chartData)}>
                    Excel
                  </p>
                  <svg
                    width="5"
                    height="4"
                    viewBox="0 0 5 4"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="2.5" cy="2" r="2" fill="#E5E5E5" />
                  </svg>

                  <p onClick={() => chartData && exportAsPNG(chartData)}>PNG</p>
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
                  {/* <li>Population size</li> */}
                  {allIndicatorsQuery?.data?.data &&
                    Object.entries(allIndicatorsQuery.data.data)
                      .slice(0, 10)
                      .map(([key, value]) => (
                        <li key={key}>
                          <Link href={`/indicator/${cleanUrlPath(key)}`}>
                            {convertFieldName(key)}
                          </Link>
                          {/* {key} */}
                        </li>
                      ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleIndicator;
