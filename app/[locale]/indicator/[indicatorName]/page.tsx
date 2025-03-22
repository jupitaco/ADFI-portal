"use client";
import React, { useEffect, useRef, useState } from "react";
import style from "./Indicator.module.scss";
import SearchMultiTagInput from "./MultiSearch";
import { CircularProgress } from "@mui/material";
import { useParams, useSearchParams } from "next/navigation";
import {
  capitalizeFirstLetter,
  cleanUrlPath,
  convertFieldName,
  //convertFieldNameRe,
  convertLinkUrl,
  customEncode,
  decodeFromUrl,
  encodeParam,
  encodeToUrl,
  formatNumber,
  removePercentage,
  repParenthesis,
  reverseConvertedFieldnames,
  reverseUnderscores,
  underscores,
} from "@/app/[locale]/utils/format";
import { useMutation, useQuery } from "@tanstack/react-query";
import { customPublicRequest } from "@/app/[locale]/utils/requestMethods";
import { AnimatePresence } from "framer-motion";
import * as Slider from "@radix-ui/react-slider";
import Share from "./share.svg";
import Info from "./info.svg";
import Image from "next/image";
import MapMain from "@/app/[locale]/charts/MapMain";
import MainLineChart from "./charts/MainLineChart";
import MainBarChart from "./charts/MainBarChart";
import Details from "./modals/Details";
import ShareModal from "./modals/Share";
import Table from "./charts/Table";
import { Line, LineChart, YAxis } from "recharts";

import {
  exportAsCSV,
  exportAsExcel,
  exportAsXML,
  exportCompAsPNG,
} from "../exports";
import ShowScroll from "@/app/[locale]/components/ShowScroll";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { useArrayFromUrl } from "../../utils/urlHelpers";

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

interface SearchResult {
  type: "country" | "indicator";
  title: string;
}

function SingleIndicator() {
  const c = useTranslations("SingleCountry");
  const t = useTranslations("SingleIndicator");
  const g = useTranslations("General");
  const selectedItems: any = useArrayFromUrl("locations");
  //console.log("selectedItems <>", selectedItems);

  // const [tags, setTags] = useState<any>([]);
  const [tags, setTags] = useState<SearchResult[]>([]);
  const [placeText, setPlaceText] = useState(t("placeText"));
  const [location, setLocation] = useState<any>("Nigeria");
  const [locations, setLocations] = useState<any>(selectedItems || []);
  const [addLocation, setAddLocation] = useState<any>(0);
  const [regions, setRegions] = useState<any>([]);
  const [currentChart, setCurrentChart] = useState<string>("line");
  const [currentModal, setCurrentModal] = useState<string>("none");
  const [indicatorInfo, setIndicatorInfo] = useState<any>();
  const [chartData, setChartData] = useState<RegionData[]>([]);
  const [barChartData, setBarChartData] = useState<any>([]);
  const [mapData, setMapData] = useState<any>([]);
  const [indicatorsList, setIndicatorsList] = useState<any>([]);
  const [currentLang, setCurrentLang] = useState<any>("english");
  const param = useParams()?.indicatorName.toString();

  const searchParams = useSearchParams();
  const query = searchParams?.get("locations");

  const indicatorfromUrl = decodeFromUrl(useParams()?.indicatorName.toString());

  const [indicatorParam, setIndicatorParam] = useState("");
  const [procTableData, setProcTableData] = useState<any[]>([]);
  const [mapYear, setMapYear] = useState(2010);
  const [barYear, setBarYear] = useState(2022);
  const chartRef = useRef<any>(null);

  const locale = useLocale();
  useEffect(() => {
    if (locale === "en") {
      setCurrentLang("english");
    } else if (locale === "fr") {
      setCurrentLang("french");
    } else if (locale === "pt") {
      setCurrentLang("portuguese");
    }
  }, [locale]);

  const router = useRouter();

  useEffect(() => {
    if (indicatorfromUrl) {
      const convIndicatorName = underscores(indicatorfromUrl);
      const encode = encodeURIComponent(convIndicatorName);
      const rep = repParenthesis(encode);
      setIndicatorParam(rep === "population" ? "Population" : rep);
    }
  }, [indicatorfromUrl]);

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

  //fetch data for africa
  const afrQuery = useQuery({
    queryKey: ["afrQuery", indicatorParam],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/indicator/africa/aggregate?indicatorName=${
            indicatorParam || " "
          }`
        )
        .then((res: any) => {
          return res?.data;
        }),
  });

  function transformDataOptimized(
    data: { totalValue: number; year: string }[]
  ): {
    region: string;
    color: string;
    data: { year: number; countryName: string; value: number }[];
  }[] {
    if (!Array.isArray(data)) {
      console.error("Error: Input data is not an array.");
      return [];
    }

    const filteredData = data.filter(
      (item) => typeof item.year === "string" && !isNaN(Number(item.year))
    );

    const groupedData: { [key: string]: number } = {};
    for (let i = 0; i < filteredData.length; i++) {
      const item = filteredData[i];
      const year = Number(item.year);
      groupedData[year] = (groupedData[year] || 0) + item.totalValue;
    }

    const transformedData: {
      region: string;
      color: string;
      data: { year: number; countryName: string; value: number }[];
    } = {
      region:
        locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa",
      color: "#367347",
      data: [],
    };

    for (const year in groupedData) {
      transformedData.data.push({
        year: Number(year),
        countryName:
          locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa",
        value: groupedData[year],
      });
    }

    return [transformedData];
  }
  const regionTr =
    locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa";
  const transformedBarData = (data: any, region = regionTr) => {
    //const mostRecentData = data?.at(-1);
    const yearData = data?.find((entry: any) => entry.year === barYear);

    return [
      {
        //year: mostRecentData?.year, // Most recent year
        year: barYear,
        region: regionTr,
        value: yearData?.value || null,
        otherData: transformDataOptimized(afrQuery?.data)[0]?.data, // Original data
      },
    ];
  };

  useEffect(() => {
    const africaData: any = transformDataOptimized(afrQuery?.data);
    console.log("africaData from query", afrQuery?.data);
    console.log("africaData from transform", africaData);

    locations.length < 1 && setChartData(africaData || []);

    const barData = transformedBarData(
      transformDataOptimized(afrQuery?.data)[0]?.data
    );

    setBarChartData(barData);
  }, [afrQuery?.data, barYear, locations.length]);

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

  const colors = [
    "#367347", // green
    "#DE7D1E", // orange
    "#397DC1", // skyblue
    "#b941f1", // purple
    "#AE2A2A", //reddish brown
  ]; // Add more colors as needed

  function transformStrValue(value: string | number | null): number | null {
    // If value is null, return null
    if (value === null) return null;

    if (Number.isNaN(value)) {
      return null;
    }

    // If value is already a number, return it
    if (typeof value === "number") return value;

    // If value is a string
    if (typeof value === "string") {
      // Remove any non-numeric characters except decimal points and minus signs
      const cleanedValue = value.replace(/[^0-9.-]/g, "");

      // Parse the cleaned string to a float
      const parsedValue = parseFloat(cleanedValue);

      // Return null if parsing resulted in NaN, otherwise return the parsed number
      return isNaN(parsedValue) ? null : parsedValue;
    }

    return null;
  }

  function shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // transform line chart data function
  function trLineData(inputData: any, colors: any) {
    // Shuffle the colors array to ensure unique colors are assigned
    //const shuffledColors = shuffleArray([...colors]);
    let colorIndex = 0;

    return inputData.map((countryData: any) => {
      const color = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;

      // Transform the data into the required format
      const transformMData = Object.entries(countryData.data)
        .map(([year, value]: [string, any]) => {
          const parsedYear = parseInt(year, 10);

          // Skip this entry if the year is NaN
          if (Number.isNaN(parsedYear)) {
            return null; // Return null for invalid entries
          }

          return {
            year: parsedYear,
            value: transformStrValue(value),
          };
        })
        .filter((item) => item !== null); // Filter out null entries

      // Remove all years with null values
      const filteredData = transformMData.filter((item) => item.value !== null);

      return {
        region:
          locale === "pt"
            ? countryData.portuguese
            : locale === "fr"
            ? countryData.french
            : countryData.country,
        color: color,
        data: filteredData,
      };
    });
  }

  // transform bar chart data function
  function trBarData(inputData: any, colors: any) {
    return inputData.map((countryData: any, index: any) => {
      const { country, data } = countryData;

      const allData = Object.entries(data).map(
        ([year, value]: [string, any]) => {
          // Parse the year
          const parsedYear = parseInt(year, 10);

          // Process the value
          let processedValue: number | null = null;

          if (typeof value === "string" && value) {
            const floatValue = parseFloat(value);
            // Check if it's a valid number
            if (isNaN(floatValue)) {
              return 0;
            }
            // If value has more than 2 decimal places, round to 2
            if (value.includes(".") && value.split(".")[1].length > 2) {
              return Math.round(floatValue * 100) / 100;
            }
            processedValue = floatValue;

            // Extract numbers from the string and parse as integer
            //const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);
            // Check if the value is a 3-digit number
            // if (numericValue > 100) {
            //   processedValue = numericValue / 10; // Convert to two-digit decimal
            // } else {
            //   processedValue = numericValue; // Keep as is
            // }
            //processedValue = numericValue;
          } else if (typeof value === "number") {
            processedValue = value;
          }

          return {
            year: parsedYear,
            value: processedValue,
          };
        }
      );

      const yearData: any = allData?.find(
        (entry: any) => entry.year === barYear
      );

      return {
        country: country, // change to country.englishName
        year: yearData?.year || null,
        value: yearData?.value || null,
        color: colors[index % colors.length],
        otherData: allData,
      };
    });
  }
  function sortDataByYear(
    data: {
      region: string;
      color: string;
      data: { year: number; value: number }[];
    }[]
  ) {
    return data.map((item) => {
      // Sort the `data` array by the `year` property
      const sortedData = item.data.sort((a, b) => a.year - b.year);

      // Return the object with the sorted `data` array
      return {
        ...item,
        data: sortedData,
      };
    });
  }
  const chartObj = {
    indicatorName: indicatorfromUrl
      ? underscores(indicatorfromUrl === "atms" ? "ATMs" : indicatorfromUrl)
      : "Population",
    countryList: locations,
  };

  const chartsMutation = useMutation({
    mutationFn: async () =>
      customPublicRequest?.post(
        `adfistreamone/values/for-each-year/arranged/country-and-region`,
        chartObj
      ),
    onError: (err: any) => {
      console.log("err", err);
    },
    onSuccess: (res: any) => {
      const lineData = trLineData(res?.data, colors);
      console.log("ress>>", res?.data);

      const sortedData: any = sortDataByYear(lineData);
      lineData[0]?.data && setChartData(sortedData);

      const barData = trBarData(res?.data, colors);
      barData[0]?.otherData && setBarChartData(barData);
    },
  });

  useEffect(() => {
    chartsMutation.mutate();
  }, [addLocation, barYear, locations.length]);

  const indicatorInfoQuery = useQuery({
    queryKey: ["indicatorInfo", indicatorParam],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/find-indicator-description/description/${
            indicatorParam === "Population%2C_Female"
              ? "population_female"
              : indicatorParam
          }`
        )
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!indicatorParam,
  });

  useEffect(() => {
    setIndicatorInfo(indicatorInfoQuery?.data || "");
  }, [indicatorInfoQuery?.data]);
  console.log("indi info <<", indicatorInfo); // ------
  const handleClose = () => {
    setCurrentModal("none");
  };

  // data for tables
  const tableQuery = useQuery({
    queryKey: ["tableData2"],
    queryFn: async () =>
      await customPublicRequest(
        `adfistreamone/indicator-data/aggregated-data?indicatorName=${indicatorParam}`
      ).then((res: any) => {
        return res?.data;
      }),
  });

  // transform function for table
  function transformData(data: any, excludedCountries: any) {
    if (!Array.isArray(data)) {
      console.error("Data is not an array.");
      return []; // Or handle the error differently
    }

    const transformedData = [];

    for (const countryData of data) {
      const { data: countryDataPoints, country } = countryData;
      // Check if the country is excluded
      if (excludedCountries.includes(country)) {
        continue; // Skip this country
      }
      let recentYear = null;
      let recentValue = null;
      const historicalData = countryDataPoints.map((dataPoint: any) => ({
        year: dataPoint.year,
        value: removePercentage(dataPoint.value),
      }));

      // Find the most recent year with a value
      for (const dataPoint of countryDataPoints) {
        if (dataPoint.value !== null) {
          recentYear = dataPoint.year;
          recentValue = removePercentage(dataPoint.value);
          break;
        }
      }
      transformedData.push({
        fieldName: country,
        recentYear,
        recentValue,
        historicalData,
      });
    }

    return transformedData;
  }
  const excludedCountries = [
    "East African",
    "East Africa",
    "Southern Africa",
    "Africa",
    "North",
    "South",
    "West Africa",
    "Central Africa",
    "Central Republic African", // since these are not real countries
  ];

  const quickSort: any = (data: any) => {
    if (data.length <= 1) {
      return data; // Base case: an array of 0 or 1 element is already sorted
    }
    const pivot = data[data.length - 1]; // Choose the last element as the pivot
    const left = []; // Array for elements less than the pivot
    const right = []; // Array for elements greater than or equal to the pivot
    for (let i = 0; i < data.length - 1; i++) {
      const item = data[i];
      if (item.fieldName.toLowerCase() < pivot.fieldName.toLowerCase()) {
        left.push(item);
      } else {
        right.push(item);
      }
    }
    // Recursively sort and combine
    return [...quickSort(left), pivot, ...quickSort(right)];
  };

  useEffect(() => {
    const transformedData = transformData(tableQuery?.data, excludedCountries);

    setProcTableData(quickSort(transformedData));
  }, [tableQuery?.data]);
  //console.log("procTableData", procTableData);
  const handleBarYearChange = (newValue: any) => {
    setBarYear(newValue[0]);
  };

  const handleYearChange = (newValue: any) => {
    setMapYear(newValue[0]);
  };

  // data for map
  const mapEndpoint = `/adfistreamone/attach-indicator/to-geojson/all-countries?indicatorName=${
    indicatorParam || "Population"
  }&year=${mapYear.toString()}`;

  const mapEndpointPost = `/adfistreamone/attach-indicator/geojson/for-selected/countries`;

  const mapQueryAll = useQuery({
    queryKey: ["mapQuery1", indicatorParam, mapYear],
    queryFn: async () =>
      await customPublicRequest(mapEndpoint).then((res: any) => {
        return res?.data;
      }),
  });

  const mapObj = {
    indicatorName: indicatorParam || "Population",
    year: mapYear.toString(),
    countryList: locations,
  };

  const mapMutation = useMutation({
    mutationFn: async () => customPublicRequest?.post(mapEndpointPost, mapObj),
    onError: (err: any) => {
      console.log("err", err);
    },
    onSuccess: (res: any) => {
      setMapData(res?.data);
    },
  });

  useEffect(() => {
    if (mapQueryAll?.data && locations.length < 1) {
      setMapData(mapQueryAll?.data);
    }
  }, [mapQueryAll?.data, mapYear]);

  useEffect(() => {
    if (locations.length >= 1) {
      mapMutation.mutate();
    }
  }, [locations.length, mapYear]);

  const topQuery = useQuery({
    queryKey: ["afrFive"],
    queryFn: async () =>
      await customPublicRequest
        .get(`/adfistreamone/indicator-search/top-five`)
        .then((res: any) => {
          return res?.data;
        }),
  });

  useEffect(() => {
    setIndicatorsList(topQuery?.data);
  }, [topQuery?.data]);

  const indicatorSelect = (indicator: any) => {
    console.log("indicator ><", indicator);
    const indiObj = {
      english: indicator?.indicator,
      french: indicator?.description?.french_indicator_name,
      portuguese: indicator?.description?.portuguese_indicator_name,
    };
    localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
    router.push(
      `/indicator/${
        indicator?.indicator &&
        cleanUrlPath(convertFieldName(indicator?.indicator).replace(/\//g, "_"))
      }` as "/indicator/:slug"
    );
  };

  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {currentModal === "Details" ? (
          <Details
            currentIndicator={
              locale === "fr"
                ? indicatorInfo?.french_indicator_name
                : locale === "pt"
                ? indicatorInfo?.portuguese_indicator_name
                : indicatorfromUrl
            }
            indicatorInfo={indicatorInfo}
            handleClose={handleClose}
          />
        ) : currentModal === "Share" ? (
          <ShareModal
            currentChart={currentChart}
            chartData={chartData}
            currentIndicator={
              locale === "fr"
                ? indicatorInfo?.french_indicator_name
                : locale === "pt"
                ? indicatorInfo?.portuguese_indicator_name
                : indicatorfromUrl
            }
            handleClose={handleClose}
            location={location}
            param={param}
            query={query}
            ref={chartRef}
          />
        ) : (
          ""
        )}
      </AnimatePresence>
      <div className={style.container}>
        {/* <ChartPng chartData={chartData} isLoading={isLoading} /> */}
        <div className={style.content} id="top">
          <div className={style.top} id="topBar">
            <div className={style.searchContainer}>
              <p className={style.smPlaceTxt}>{placeText}</p>
              <SearchMultiTagInput
                currentCountry={
                  locale === "fr"
                    ? indicatorInfo?.french_indicator_name
                    : locale === "pt"
                    ? indicatorInfo?.portuguese_indicator_name
                    : indicatorfromUrl
                }
                tags={tags}
                setTags={setTags}
                locations={locations}
                setLocations={setLocations}
                regions={regions}
                setRegions={setRegions}
                chartData={chartData}
                setChartData={setChartData}
                addLocation={addLocation}
                setAddLocation={setAddLocation}
                placeText={isWidthLessThanOrEqual550() ? "" : placeText}
                setPlaceText={setPlaceText}
              />
            </div>
            {/* <ContinentYearDisplay data={attributesArray} continent={location} /> */}
            <div className={style.title}>
              <div>
                <h2>
                  {locale === "fr"
                    ? indicatorInfo?.french_indicator_name
                    : locale === "pt"
                    ? indicatorInfo?.portuguese_indicator_name
                    : indicatorfromUrl}
                </h2>
                {indicatorInfo?.input_metric_short_def && (
                  <p>
                    {locale === "en" && indicatorInfo?.input_metric_short_def}
                    {locale === "fr" &&
                      indicatorInfo?.french_long_definition !== "NAN" &&
                      indicatorInfo?.french_long_definition.substr(0, 150)}
                    {locale === "pt" &&
                      indicatorInfo?.portuguese_long_definition !== "NAN" &&
                      indicatorInfo?.portuguese_long_definition.substr(0, 150)}
                    {locale !== "en" &&
                      indicatorInfo?.french_long_definition.length > 150 &&
                      " ..."}
                  </p>
                )}
              </div>
            </div>
          </div>
          <ShowScroll />
          <div className=" mt-6 relative">
            <div className={style.info}>
              {afrQuery.isLoading ? (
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
                        <p>{t("line")}</p>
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
                        <p>{t("bar")}</p>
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
                        <p>{t("map")}</p>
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
                        <p>{t("table")}</p>
                      </div>
                    </div>
                    <div className={style.chartsBtns}>
                      <button
                        onClick={() =>
                          currentChart === "line" && setCurrentModal("Share")
                        }
                      >
                        <Image src={Share} alt="share" />
                        {t("share")}
                      </button>
                      <button onClick={() => setCurrentModal("Details")}>
                        <Image src={Info} alt="share" />
                        {t("details")}
                      </button>
                    </div>
                  </div>
                  {afrQuery?.isLoading ||
                    (transformDataOptimized(afrQuery?.data).length < 1 && (
                      <div
                        style={{ marginTop: "-20px" }}
                        className={style.loadingBx}
                      >
                        <CircularProgress color="inherit" size="50px" />
                        <p className="mt-4">{g("load")}</p>
                      </div>
                    ))}
                  {currentChart === "line" &&
                    transformDataOptimized(afrQuery?.data).length >= 1 &&
                    !afrQuery?.isLoading && (
                      <MainLineChart
                        chartData={
                          chartData || transformDataOptimized(afrQuery?.data)
                        }
                        type={indicatorInfo?.output_type}
                        isLoading={afrQuery?.isLoading}
                      />
                    )}

                  {currentChart === "bar" &&
                    barChartData &&
                    chartData.length >= 1 && (
                      <div id="barChartBox">
                        <MainBarChart chartData={barChartData} />
                        {/* {locations.length < 1 && ( */}
                        <div className={style.chartsBottom}>
                          <div className="w-full max-w-4xl">
                            <div className="relative">
                              <div className="flex items-center">
                                <div className="flex items-center">
                                  <div className="flex items-center text-xs font-normal text-gray-700 ml-10">
                                    <p>{barYear}</p>
                                  </div>
                                </div>
                                <Slider.Root
                                  defaultValue={[2010]}
                                  min={2010}
                                  max={2023} // get the max year of the data
                                  step={1}
                                  value={[barYear]}
                                  onValueChange={handleBarYearChange}
                                  className="relative flex w-full touch-none select-none items-center h-1 ml-24 mr-12"
                                >
                                  <Slider.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
                                    <Slider.Range className="absolute h-full rounded-full bg-green-700" />
                                  </Slider.Track>
                                  <Slider.Thumb className="block h-4 w-4 rounded-full border bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" />
                                </Slider.Root>

                                {/* <div className="flex items-center text-xs font-normal text-gray-700 mr-10">
                                  <p>2023</p>
                                </div> */}
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* )} */}
                      </div>
                    )}
                  {currentChart === "map" && mapData && (
                    <>
                      <MapMain
                        mapData={mapData}
                        // isLoading={mapMutation.isPending}
                      />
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
                                max={2023} // get the max year of the data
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

                              {/* <div className="flex items-center text-xs font-normal text-gray-700 mr-10">
                                <p>2023</p>
                              </div> */}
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
                    <h2>{t("tabletitle")}</h2>
                    <p>{t("tableSubtitle")}</p>
                  </div>
                </div>

                <div className={style.table}>
                  <div className={style.tableTop}>
                    <p>{c("country")}</p>
                    <p>{c("rec")}</p>
                    <p>{c("val")}</p>
                    <p>{c("trend")}</p>
                  </div>
                  {tableQuery?.isLoading && (
                    <div className={style.loadingBx}>
                      <CircularProgress color="inherit" size="50px" />
                      <p className="mt-4">{g("load")}</p>
                    </div>
                  )}
                  {procTableData &&
                    procTableData.map((field: any, index: number) => (
                      <div className={style.tableItem} key={index}>
                        <p>{convertFieldName(field?.fieldName)}</p>
                        <p>{field?.recentYear || "N/A"}</p>
                        <p>
                          {" "}
                          <span>{formatNumber(field?.recentValue)}</span>
                        </p>
                        <div className={style.chart}>
                          {field?.historicalData &&
                            ((field?.historicalData.filter(
                              (item: any) => item.value === null
                            ).length /
                              field?.historicalData.length) *
                              100 >
                            50 ? (
                              <p
                                style={{
                                  textAlign: "right",
                                  marginLeft: "5em",
                                }}
                              >
                                N/A
                              </p>
                            ) : (
                              <LineChart
                                width={100}
                                height={91}
                                data={field?.historicalData}
                              >
                                <YAxis hide domain={["auto", "auto"]} />
                                <Line
                                  type="natural"
                                  dataKey="value"
                                  stroke="#367347"
                                  dot={false}
                                />
                              </LineChart>
                            ))}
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
                  <p
                    className=" ml-2 text-green-950 "
                    style={{ fontSize: "20px" }}
                  >
                    {c("dLoad")}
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

                  {/* <p onClick={() => chartData && exportAsPNG(chartData)}>PNG</p> */}
                  {currentChart === "line" ? (
                    <p
                      onClick={() =>
                        exportCompAsPNG("shareChartBox", "LineChart.png")
                      }
                    >
                      PNG
                    </p>
                  ) : currentChart === "bar" ? (
                    <p
                      onClick={() =>
                        exportCompAsPNG("barChartBox", "BarChart.png")
                      }
                    >
                      PNG
                    </p>
                  ) : currentChart === "map" ? (
                    <p
                      onClick={() => exportCompAsPNG("shareMapBox", "Map.png")}
                    >
                      PNG
                    </p>
                  ) : (
                    <p onClick={() => exportCompAsPNG("tableBox", "Table.png")}>
                      PNG
                    </p>
                  )}
                </div>
              </div>

              <div className={style.explore}>
                <p
                  className=" text-green-950"
                  style={{ fontSize: "20px", fontWeight: "500" }}
                >
                  {c("explore")}
                </p>
                <ul>
                  {indicatorsList?.slice(0, 10).map((result: any) => (
                    <li key={result?.indicator}>
                      <Link
                        style={{ cursor: "pointer" }}
                        href={
                          `/indicator/${encodeToUrl(
                            result?.indicator
                          )}` as "/indicator/:slug"
                        }

                        //onClick={() => indicatorSelect(result)}
                      >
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
        </div>
      </div>
    </>
  );
}

export default SingleIndicator;
