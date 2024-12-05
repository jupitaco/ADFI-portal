"use client";
import React, { useEffect, useState } from "react";
import style from "./Indicator.module.scss";
import SearchMultiTagInput from "./MultiSearch";
import { CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import { capitalizeFirstLetter, convertLinkUrl } from "@/app/utils/format";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "@/app/utils/requestMethods";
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
  const [locations, setLocations] = useState(["Nigeria"]);
  const [fetchResults, setFetchResults] = useState<any[]>([]);
  const [currentChart, setCurrentChart] = useState<string>("line");
  const [currentModal, setCurrentModal] = useState<string>("none");
  const [isLoading, setIsLoading] = useState(false);
  const [indicatorInfo, setIndicatorInfo] = useState<any>();
  const [chartData, setChartData] = useState<RegionData[]>([]);
  const [barChartData, setBarChartData] = useState<any>([]);
  const param = useParams()?.indicatorName.toString();
  const currentIndicator = capitalizeFirstLetter(convertLinkUrl(param));
  const sideBar = document.getElementById("sideBar");

  console.log("currentIndicator", currentIndicator);

  window.addEventListener("scroll", function () {
    let scrollTop = window.scrollX || document.documentElement.scrollTop;
    if (scrollTop > 350) {
      sideBar?.classList.add(style.sticky);
    } else {
      sideBar?.classList.remove(style.sticky);
    }
  });
  //

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const regionEndpoint = `${baseUrl}jsonapi/node/countries_regions`;
  const fetchAllPages = async (path: string): Promise<any[]> => {
    let results: any = [];
    let nextUrl = `${path}?page[limit]=999`;

    while (nextUrl) {
      const response = await fetch(nextUrl);
      const data: any = await response.json();
      results = [...results, ...data.data];
      nextUrl = data.links?.next?.href;
    }
    //console.log("results", results);

    return results;
  };

  const regionsQuery = useQuery({
    queryKey: ["africa"],
    queryFn: async () =>
      await fetchAllPages(regionEndpoint).then((res: any) => {
        return res;
      }),
  });
  console.log("regionsQuery", regionsQuery?.data);

  const normalizeTitle = (title: string) => title.split("-")[0]; // Remove year suffix

  // Remove duplicates based on normalized title
  const uniqueTitles = Array.from(
    new Map(
      regionsQuery?.data?.map((item: any) => [
        normalizeTitle(item.attributes.title),
        item,
      ])
    ).values()
  );

  console.log("unique", uniqueTitles);

  const totalFigure = regionsQuery?.data?.reduce(
    (total: any, item: any) => total + item.attributes[`field_${param}`],
    0
  );

  console.log("totalFigure", totalFigure);

  // const extractedData = regionsQuery?.data?.map((item:any) => ({
  //   [`field_${param}`]: item.attributes[`field_${param}`],
  // }));

  // const rgAttributesArray = regionsQuery?.data?.map((array: any) =>
  //   array?.map((item: { attributes: any }) => item.attributes)
  // );

  // const rgData =
  //   rgAttributesArray &&
  //   rgAttributesArray.map((arrayItem: any) =>
  //     arrayItem
  //       ?.filter((item: any) => {
  //         const words = item.title.split(/[\s-]+/);
  //         // Check if any location in locations array matches
  //         // return locations.some(
  //         //   (location) => words[0] === location && words.length > 1
  //         // );
  //       })
  //       .sort((a: any, b: any) => {
  //         const yearA = parseInt(a.title.split(/[\s-]+/).pop() || "0");
  //         const yearB = parseInt(b.title.split(/[\s-]+/).pop() || "0");
  //         return yearA - yearB;
  //       })
  //   );

  //console.log("rgData", rgData);

  // const indicatorsMultiple = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${locationsFormat}&filter[title][operator]=IN`;
  const indicatorEndpoint = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${location}&filter[title][operator]=CONTAINS`;

  const indicatorQuery = useQuery({
    queryKey: ["singleIndicator"],
    queryFn: async () =>
      await publicRequest.get(indicatorEndpoint).then((res: any) => {
        return res?.data;
      }),
  });
  console.log("indicatorQuery", indicatorQuery?.data?.data);
  //to get initial data

  // Query for additional locations
  const additionalIndicatorEndpoint = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${
    locations[locations.length - 1]
  }&filter[title][operator]=CONTAINS`;
  const { data: additionalData } = useQuery({
    queryKey: ["multipleIndicators", locations[locations.length - 1]],
    queryFn: async () => {
      const response = await fetch(additionalIndicatorEndpoint);
      const data = await response.json();
      return data.data;
    },
    enabled: locations.length > 1, // Only run when locations array has items
    // onSettled: (data:any, error:any) => {
    //   if (!error) {
    //     setFetchResults(prev => [...prev, ...data]);
    //   }
    // }
  });
  //console.log("err", error);

  useEffect(() => {
    if (additionalData) {
      setFetchResults((prev) => [...prev, additionalData]);
    }
  }, [additionalData]);

  // Initialize results with initial data when it's available
  useEffect(() => {
    if (indicatorQuery.data) {
      setFetchResults((prev) => [...prev, indicatorQuery.data?.data]);
      // setFetchResults(additionalData)
    }
  }, [indicatorQuery.data]);

  const attributesArray = fetchResults.map((array) =>
    array.map((item: { attributes: any }) => item.attributes)
  );

  // console.log("Query fetch res >>>?", fetchResults);
  // console.log("Query>>>?", attributesArray);

  useEffect(() => {
    const regionalData =
      attributesArray &&
      attributesArray.map((arrayItem) =>
        arrayItem
          ?.filter((item: any) => {
            const words = item.title.split(/[\s-]+/);
            // Check if any location in locations array matches
            return locations.some(
              (location) => words[0] === location && words.length > 1
            );
          })
          .sort((a: any, b: any) => {
            const yearA = parseInt(a.title.split(/[\s-]+/).pop() || "0");
            const yearB = parseInt(b.title.split(/[\s-]+/).pop() || "0");
            return yearA - yearB;
          })
      );

    //console.log("regionalData", regionalData);

    //Process data to handle missing values
    const processedData =
      regionalData &&
      regionalData.map((array) =>
        array?.slice(0, -1).map((item: any, index: any) => {
          // Get year from title
          const year = item.title.split(/[\s-]+/).pop() || "";

          // Get country name by removing year and any numbers
          const countryName = item.title
            .split(/[\s-]+/)
            .filter((word: string) => isNaN(Number(word)))
            .join(" ");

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

        return {
          region: countryName,
          color: color,
          data: data,
        };
      });
      setChartData(formattedData);
      //console.log("formattedData", formattedData);

      const barChartDataRe = processedData?.map((array) => {
        // Get country name from first item
        const countryName = array[0]?.countryName;

        // Get most recent entry (last item in array)
        const mostRecentData = array[array.length - 1];

        return {
          country: countryName,
          value: mostRecentData?.value,
          color: colors[processedData.indexOf(array) % colors.length],
        };
      });
      setBarChartData(barChartDataRe);
    }
  }, [indicatorQuery?.data, fetchResults]);

  // Indicator Info
  const infoEndpoint = `jsonapi/node/data_d?filter[field_dir_indicator_name][value]=${currentIndicator.toLowerCase()}&filter[field_dir_indicator_name][case]=false`;
  const indicatorInfoQuery = useQuery({
    queryKey: ["indicatorInfo"],
    queryFn: async () =>
      await publicRequest.get(infoEndpoint).then((res: any) => {
        return res?.data;
      }),
  });

  useEffect(() => {
    setIndicatorInfo(indicatorInfoQuery?.data?.data[0]?.attributes);
  }, [indicatorInfoQuery?.data]);
  const handleClose = () => {
    setCurrentModal("none");
  };

  // data for tables

  // create slider
  const handleYearRangeChange = (range: [number, number]) => {
    // Filter chartData based on selected year range
    const filteredData = chartData.map((item) => ({
      ...item,
      data: item.data.filter((d) => d.year >= range[0] && d.year <= range[1]),
    }));
    // Update your chart with filtered data
  };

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
                      <button onClick={() => setCurrentModal("Share")}>
                        <Image src={Share} alt="share" />
                        Share
                      </button>
                      <button onClick={() => setCurrentModal("Details")}>
                        <Image src={Info} alt="share" />
                        Details
                      </button>
                    </div>
                  </div>

                  {currentChart === "line" && chartData && (
                    <SampleLineChart
                      chartData={chartData}
                      isLoading={isLoading}
                    />
                  )}

                  {currentChart === "bar" && chartData && (
                    <MainBarChart chartData={barChartData} />
                  )}
                  {currentChart === "map" && <MapMain />}

                  {currentChart === "table" && chartData && (
                    <Table chartData={chartData} location={location} />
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
                <div className={style.table}>
                  <div className={style.tableTop}>
                    <p>Country</p>
                    <p>Most recent year</p>
                    <p>Value</p>
                    <p>Trend</p>
                  </div>
                  <div className={style.tableItem}>
                    <p>Algeria</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Angola</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Benin</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Botswanna</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Burkina Faso</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Burundi</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Cape Verde</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      <Image src={Chart} alt="chart" />
                    </div>
                  </div>
                  <div className={style.tableItem}>
                    <p>Cameroun</p>

                    <p className="mr-8">2023</p>

                    <p>
                      <span>2 Million</span>
                    </p>

                    <div className={style.chart}>
                      {/* <Image src={Chart} alt="chart" /> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={style.sideBar} id="sideBar">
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
                  <p
                  //onClick={() => exportToCSV(exportData)}
                  >
                    CSV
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

                  <p
                  //onClick={() => exportToXML(exportData)}
                  >
                    XML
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

                  <p
                  //onClick={() => exportToExcel(exportData)}
                  >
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

                  <p
                  //onClick={() => exportToPNG(exportData)}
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

export default SingleIndicator;
