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
} from "@/app/utils/format";
import { useMutation, useQuery } from "@tanstack/react-query";
import { customPublicRequest, publicRequest } from "@/app/utils/requestMethods";
import { AnimatePresence } from "framer-motion";

import Share from "./share.svg";
import Info from "./info.svg";
import Image from "next/image";
import MapMain from "@/app/charts/MapMain";
import MainLineChart from "./charts/MainLineChart";
import SampleLineChart from "./charts/SampleLineChart";
import MainBarChart from "./charts/MainBarChart";
import Chart from "./Chart.svg";
// import ContinentYearDisplay from "./IndiDisplay";
import SliderOne from "./SliderOne";
import SliderTwo from "./SliderTwo";
import SliderThree from "./SliderThree";

import Details from "./modals/Details";
import ShareModal from "./modals/Share";
import Table from "./charts/Table";
import { IndicatorContext } from "@/app/context/IndicatorContext";
import DataTableSingle from "./DataTableSingle";
import DataTableMain from "./DataTableMain";
import { Line, LineChart, YAxis } from "recharts";
import Link from "next/link";
import { set } from "date-fns";
import {
  exportToCSV,
  exportToExcel,
  exportToPNG,
  exportToXML,
} from "@/app/utils/exports";
import {
  exportAsCSV,
  exportAsExcel,
  exportAsPNG,
  exportAsXML,
} from "../exports";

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
  //console.log("param", param);

  const [indicatorState] = useContext<any>(IndicatorContext);
  //const IndicatorTitle = indicatorState?.title;
  const IndicatorTitle =
    typeof window !== "undefined"
      ? localStorage.getItem("currentIndicator")
      : " ";

  //console.log("indicator context??", indicatorState);

  //console.log("currentIndicator", currentIndicator);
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

  //

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const individualEndpoint = `drupalconnection/indicators/all-groups/search/process-data?keyword=${IndicatorTitle}&title=Nigeria`;

  // individual fetch
  const individualQuery = useQuery({
    queryKey: ["indivIndicator"],
    queryFn: async () =>
      await customPublicRequest.get(individualEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  console.log("indivIndicator >", individualQuery?.data);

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

  function normalizeKeyword(keyword: string): string {
    return keyword.trim().replace(",", "");
  }
  function transformKeywordData(
    data: InputData,
    keyword: string,
    latestLocation: string
  ): TransformedData[] {
    if (!individualQuery?.data) return [];
    // Check if keyword exists in data
    const normalizedKeyword = normalizeKeyword(keyword);
    console.log("norm keyword", normalizedKeyword);

    // Check if normalized keyword exists in data
    if (!(normalizedKeyword in data)) {
      throw new Error(`Keyword "${normalizedKeyword}" not found in data`);
    }

    const yearData = data[normalizedKeyword].years;

    return (
      Object.entries(yearData)
        // Filter out empty values
        .filter(([_, value]) => value !== "")
        .map(([year, value]) => ({
          year: parseInt(year),
          countryName: latestLocation,
          value: parseFloat(value) || null,
        }))
    );
  }

  useEffect(() => {
    setIndiResult(
      individualQuery?.data
        ? transformKeywordData(
            individualQuery?.data,
            IndicatorTitle!.toLowerCase(),
            "Africa"
          )
        : "Empty"
    );
    console.log("real", indiResult); // processed data alternative
  }, [individualQuery?.data, indiResult]);

  // africa fetch
  const africaEndpoint = `drupalconnection/all-africa/sum-all-fields`;
  const afQuery = useQuery({
    queryKey: ["afIndicator"],
    queryFn: async () =>
      await customPublicRequest.get(africaEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("afIndicator >", afQuery?.data);

  //const indicatorEndpoint = `jsonapi/node/countries_regions?filter[title][value]=${location}&filter[title][operator]=CONTAINS`;
  //const indicatorEndpoint = `jsonapi/node/countries_regions?filter[title][value]=${location}&filter[title][operator]=CONTAINS&fields[node--countries_regions]=title`;
  // const indicatorQuery = useQuery({
  //   queryKey: ["singleIndicator"],
  //   queryFn: async () =>
  //     await publicRequest.get(indicatorEndpoint).then((res: any) => {
  //       return res?.data;
  //     }),
  // });
  //console.log("indicatorQuery >", indicatorQuery);
  //to get initial data

  const latestLocation = locations?.at(-1) ?? "";
  //console.log("latestLocation", latestLocation);

  const encodedLocation = encodeURIComponent(latestLocation).replace(
    /%20/g,
    " "
  );

  // Query for additional locations
  const additionalIndicatorEndpoint = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${encodedLocation}&filter[title][operator]=CONTAINS`;
  const { data: additionalData } = useQuery({
    queryKey: ["multipleIndicators", locations],
    queryFn: async () => {
      const response = await fetch(additionalIndicatorEndpoint);
      const data = await response.json();
      return data.data;
    },
    enabled: locations.length >= 1, // Only run when locations array has items
    // onSettled: (data:any, error:any) => {
    //   if (!error) {
    //     setFetchResults(prev => [...prev, ...data]);
    //   }
    // }
  });
  //console.log("additionalData", fetchResults);

  useEffect(() => {
    if (additionalData) {
      setFetchResults((prev) => [...prev, additionalData]);
    }
  }, [additionalData]);

  // Initialize results with initial data when it's available
  //useEffect(() => {
  //   if (indicatorQuery.data) {
  //     setFetchResults((prev) => [...prev, indicatorQuery.data?.data]);
  //     // setFetchResults(additionalData)
  //   }
  // }, [indicatorQuery.data]);
  // Initialize results with initial (africa) data when it's available
  useEffect(() => {
    if (afQuery?.data && individualQuery?.data) {
      const colors: string[] = [
        "#367347",
        "#DE7D1E",
        "#397DC1",
        "#256A3C",
        "#022C47",
      ];

      const transformData = () => {
        const regions: string[] = ["Africa"];

        //const fieldName = `field_${param}`;

        // First transform the data into year-value pairs
        // const yearValuePairs = Object.entries(afQuery.data).map(
        //   ([year, yearData]) => {
        //     const yearDataObj = yearData as { [key: string]: any };
        //     if (!(fieldName in yearDataObj)) {
        //       throw new Error(
        //         `Field "${fieldName}" not found in data for year ${year}`
        //       );
        //     }

        //     return {
        //       year: parseInt(year),
        //       value: yearDataObj[fieldName],
        //     };
        //   }
        // );

        // Then create the final format for each region
        return regions.map((region, index) => ({
          region: region,
          color: colors[index % colors.length],
          data: indiResult ? indiResult.slice(0, -3) : [],
        }));
      };
      const formattedData: any = transformData();
      //console.log("formattedData >>>>", formattedData[0]?.data);
      setChartData(formattedData);

      // Return the region, value for the dynamic field, and the color
      // const transformBarData = (data: any, region = "Africa") => {
      //   const mostRecentData = data.at(-1);

      //   return {
      //     year: mostRecentData?.year, // Most recent year
      //     region , // Default region or provided region
      //     value: mostRecentData?.value, // Value from the most recent year
      //     otherData: data, // Original data
      //   };
      // };
      //const barData = transformBarData(formattedData[0]?.data);

      // const transformedData = formattedData[0]?.data?.map((array: any) => {
      //   // Get most recent entry (last item in array)
      //   //const mostRecentData = array[array.length - 1];
      //   const mostRecentData = array.at(-1);
      //   return {
      //     year: mostRecentData?.year, // Most recent year
      //     region: "Africa", // Default region or provided region
      //     value: mostRecentData?.value, // Value from the most recent year
      //     otherData: formattedData[0]?.data, // Original data
      //   };
      // });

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
    //console.log("tf is chartData", chartData);
  }, [afQuery.data]);

  //chart data

  const attributesArray = fetchResults.map((array) =>
    array.map((item: { attributes: any }) => item.attributes)
  );

  useEffect(() => {
    // const regionalData =
    //   attributesArray &&
    //   attributesArray.map((arrayItem) =>
    //     arrayItem
    //       ?.filter((item: any) => {
    //         //const words = item.title.split(/[\s-]+/);
    //         const words = item.title.split(/\s*-\s*/);

    //         // Check if any location in locations array matches
    //         return locations.some(
    //           (location: any) => words[0] === location && words.length > 1
    //         );
    //       })
    //       .sort((a: any, b: any) => {
    //         const yearA = parseInt(a.title.split(/[\s-]+/).pop() || "0");
    //         const yearB = parseInt(b.title.split(/[\s-]+/).pop() || "0");
    //         // console.log("yearA", yearA);
    //         // console.log("yearB", yearB);

    //         return yearA - yearB;
    //       })
    //   );
    //console.log("regionalData", regionalData);

    const regionalData =
      attributesArray &&
      attributesArray.map((arrayItem) =>
        arrayItem
          ?.filter((item: any) => {
            // Split country and year by first occurrence of a 4-digit number
            const regex = /(.*?)(\d{4})$/;
            const match = item.title.match(regex);

            // If a match is found (country and year were separated correctly)
            if (match) {
              // Clean country name: trim whitespace and remove dashes
              const countryName = match[1].trim().replace(/-/g, ""); // Remove dashes and trim whitespace
              const year = match[2]; // Extracted 4-digit year

              // console.log("Processing item:", item.title);
              // console.log("Extracted countryName:", countryName);
              // console.log("Extracted year:", year);

              // Check if countryName matches any location (case-insensitive)
              //const matchesLocation = locations.some(
              //   (location: any) =>
              //     countryName.toLowerCase() === location.toLowerCase()
              // );
              const matchesLocation = locations.some((location: any) => {
                //console.log("Comparing:", countryName, "with", location);
                return (
                  countryName.toLowerCase().trim() ===
                  location.toLowerCase().trim()
                );
              });

              //console.log("Does it match a location?", matchesLocation);

              // Return true if it matches a location and has a valid year
              return matchesLocation && year;
            }

            // Return false if no match is found
            return false;
          })
          .sort((a: any, b: any) => {
            // Extract year using regex and sort
            const regex = /(.*?)(\d{4})$/;
            const yearA = parseInt(a.title.match(regex)?.[2] || "0");
            const yearB = parseInt(b.title.match(regex)?.[2] || "0");

            return yearA - yearB;
          })
      );

    //console.log("regionalData", regionalData);

    //Process data to handle missing values
    const processedData =
      regionalData &&
      regionalData.map((array) =>
        //array?.slice(0, -1).map((item: any, index: any) => {
        array?.map((item: any, index: any) => {
          // Get year from title
          const year = item.title.split(/[\s-]+/).pop() || "";
          //console.log("year", year);

          // Get country name by removing year and any numbers
          const countryName = item.title
            .split(/[\s-]+/)
            .filter((word: string) => isNaN(Number(word)))
            .join(" ");
          //console.log("countryName", countryName);

          const fieldName = `field_${param}`;
          let value = parseFloat(item ? item[fieldName] : 0);

          if (!value && index > 0) {
            value = array[index - 1]?.[`field_${param}`];
          }

          return {
            year,
            countryName,
            value,
          };
        })
      );
    //processed
    //console.log("processedData", processedData);
    if (attributesArray && processedData) {
      const colors = ["#367347", "#DE7D1E", "#397DC1", "#256A3C", "#022C47"]; // Add more colors as needed

      const formattedData = processedData?.map((array, arrayIndex) => {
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
      console.log("formattedData", formattedData);

      const barChartDataRe = processedData?.map((array) => {
        // Get country name from first item
        const countryName = array[0]?.countryName;

        // Get most recent entry (last item in array)
        const mostRecentData = array[array.length - 1];

        //console.log("array <>", array);

        return {
          country: countryName,
          value: mostRecentData?.value,
          color: colors[processedData.indexOf(array) % colors.length],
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
  const tableEndpoint =
    "drupalconnection/adfiportal.online/jsonapi/node/countries_regions";

  const tableQuery = useQuery({
    queryKey: ["tableData"],
    queryFn: async () =>
      await customPublicRequest(tableEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  //console.log("tableData", tableQuery?.data?.data);
  const tableData = tableQuery?.data?.data ? tableQuery?.data?.data : "";

  type Attributes = {
    [key: string]: any; // Allows any additional dynamic keys
  };

  type YearData = {
    year: string;
    attributes: Attributes;
  };

  type CountryData = {
    [country: string]: YearData[];
  };

  type ProcessedField = {
    fieldName: string;
    recentYear: string | null;
    recentValue: number;
    historicalData: { year: string; value: number }[];
  };

  function processFields(
    data: CountryData,
    fieldKey: string
  ): ProcessedField[] {
    const excludedCountries = [
      "East African",
      "East Africa",
      "Southern Africa",
      "Africa",
      "West Africa",
      "Central Africa",
    ];

    return Object.entries(data)
      .filter(([country]) => !excludedCountries.includes(country)) // Exclude specified countries
      .map(([country, records]) => {
        // Sort records by year in descending order
        const sortedRecords = [...records].sort(
          (a, b) => parseInt(b.year) - parseInt(a.year)
        );

        // Find the earliest available record with a valid value for the dynamic key
        const earliestAvailableRecord = sortedRecords.find(
          (record) =>
            record.attributes?.[fieldKey] !== undefined &&
            record.attributes?.[fieldKey] !== null
        );

        const recentYear = earliestAvailableRecord?.year || null;
        const recentValue =
          earliestAvailableRecord?.attributes?.[fieldKey] !== undefined &&
          earliestAvailableRecord?.attributes?.[fieldKey] !== null
            ? parseFloat(earliestAvailableRecord.attributes[fieldKey])
            : 0;

        // Extract historical data
        const historicalData = records.map((record) => ({
          year: record.year,
          value:
            record.attributes?.[fieldKey] !== undefined &&
            record.attributes?.[fieldKey] !== null
              ? parseFloat(record.attributes[fieldKey])
              : 0,
        }));

        return {
          fieldName: country,
          recentYear,
          recentValue,
          historicalData,
        };
      });
  }

  // Pass the dynamic key
  const fieldKey = `field_${param}`;
  const processedFields = processFields(tableData, fieldKey);

  //console.log("proc", processedFields);

  // data for map
  const mapEndpoint = "/drupalconnection/polygon-geojson/enriched/filter";

  const mapObj = {
    countryNames: locations,
    year: "2023",
    title: param,
  };
  // const mapQuery = useQuery({
  //   queryKey: ["mapData"],
  //   queryFn: async () =>
  //     await customPublicRequest.post(mapEndpoint).then((res: any) => {
  //       return res?.data;
  //     }),
  // });
  // console.log("mapData", mapQuery?.data);

  const mapMutation = useMutation({
    mutationFn: async () => customPublicRequest?.post(mapEndpoint, mapObj),
    onError: (err: any) => {
      console.log("err", err);
    },
    onSuccess: (res: any) => {
      //queryClient.invalidateQueries({ queryKey: ["userCourses"] });
      //console.log("res>>>1", res?.data);
      setMapData(res?.data);
    },
  });

  useEffect(() => {
    mapMutation.mutate();
    //console.log("locations tf?", locations);

    //set map data
  }, [locations]);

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
            currentIndicator={currentIndicator}
            indicatorInfo={indicatorInfo}
            handleClose={handleClose}
          />
        ) : currentModal === "Share" ? (
          <ShareModal
            currentChart={currentChart}
            chartData={chartData}
            currentIndicator={currentIndicator}
            handleClose={handleClose}
            location={location}
            param={param}
          />
        ) : (
          ""
        )}
      </AnimatePresence>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.top} id="topBar">
            <div className={style.searchContainer}>
              <SearchMultiTagInput
                currentCountry={currentIndicator}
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
                  {currentIndicator}
                  {/* {countryOneTitle}
                  {secondCountry !== "" ? ", " + secondCountry : ""} */}
                </h2>
                <p>
                  {indicatorInfo
                    ? indicatorInfo.field_long_definition?.substr(0, 200)
                    : ""}
                </p>
              </div>
            </div>
          </div>
          <div className="flex mt-6 relative">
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
                  {afQuery?.isLoading && (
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
                    !afQuery?.isLoading && (
                      <MainLineChart
                        chartData={chartData}
                        isLoading={isLoading}
                      />
                      // <SampleLineChart
                      //   chartData={chartData}
                      //   isLoading={isLoading}
                      // />
                    )}

                  {currentChart === "bar" && chartData && (
                    <MainBarChart chartData={barChartData} />
                  )}
                  {currentChart === "map" && mapData && (
                    <MapMain mapData={mapData} />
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
                    processedFields.map((field, index) => (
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
