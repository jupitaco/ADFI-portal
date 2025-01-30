"use client";
import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import style from "./Indicator.module.scss";
import SearchMultiTagInput from "./MultiSearch";
import { CircularProgress } from "@mui/material";
import { useParams } from "next/navigation";
import {
  capitalizeFirstLetter,
  cleanUrlPath,
  convertFieldName,
  //convertFieldNameRe,
  convertLinkUrl,
  customEncode,
  encodeParam,
  formatNumber,
  removePercentage,
  repParenthesis,
  reverseConvertedFieldnames,
  reverseUnderscores,
  underscores,
} from "@/app/[locale]/utils/format";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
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

import {
  exportAsCSV,
  exportAsExcel,
  exportAsPNG,
  exportAsXML,
  exportCompAsPNG,
} from "../exports";
import ShowScroll from "@/app/[locale]/components/ShowScroll";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { IndicatorContext } from "../../context/IndicatorContext";
import ChartPng from "./modals/chartPng";
import YearRangeSlider from "./charts/RangeSlider";

interface SearchResult {
  type: "country" | "indicator" | "region";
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

function SingleIndicator() {
  const c = useTranslations("SingleCountry");
  const t = useTranslations("SingleIndicator");
  const g = useTranslations("General");

  const [tags, setTags] = useState<any>([]);
  const [placeText, setPlaceText] = useState(t("placeText"));
  const [location, setLocation] = useState<any>("Nigeria");
  const [locations, setLocations] = useState<any>([]);
  const [addLocation, setAddLocation] = useState<any>(0);
  const [regions, setRegions] = useState<any>([]);
  const [fetchResults, setFetchResults] = useState<any[]>([]);
  const [currentChart, setCurrentChart] = useState<string>("line");
  const [currentModal, setCurrentModal] = useState<string>("none");
  const [isLoading, setIsLoading] = useState(false);
  const [indicatorInfo, setIndicatorInfo] = useState<any>();
  const [chartData, setChartData] = useState<RegionData[]>([]);
  const [barChartData, setBarChartData] = useState<any>([]);
  const [mapData, setMapData] = useState<any>([]);
  const [indiResult, setIndiResult] = useState<any>();
  const [indicatorsList, setIndicatorsList] = useState<any>([]);
  const [currentLang, setCurrentLang] = useState<any>("english");
  const param = convertFieldName(useParams()?.indicatorName.toString());
  const currentIndicator = capitalizeFirstLetter(
    convertLinkUrl(convertFieldName(param))
  );
  const [indicatorParam, setIndicatorParam] = useState("");
  const [procTableData, setProcTableData] = useState<any[]>([]);
  const [mapYear, setMapYear] = useState(2010);
  const [barYear, setBarYear] = useState(2022);

  const chartRef = useRef<any>(null);

  //console.log("chart ref", document.getElementById("shareChartBox"));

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

  const router = useRouter();

  const Indicator: any =
    typeof window !== "undefined"
      ? localStorage.getItem("currentIndicator")
      : null;
  const indParsed = JSON.parse(Indicator);
  const IndicatorTitle = indParsed?.english;
  const IndicatorTitlefr = indParsed?.french;
  const IndicatorTitlept = indParsed?.portuguese;
  // console.log("IndicatorTitle", IndicatorTitle);

  useEffect(() => {
    if (IndicatorTitle) {
      const convIndicatorName = underscores(IndicatorTitle);
      const encode = encodeURIComponent(convIndicatorName);
      const rep = repParenthesis(encode);

      setIndicatorParam(rep === "population" ? "Population" : rep);
    }
  }, [IndicatorTitle]);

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

  // individual fetch
  const afrQuery = useQuery({
    queryKey: ["afrQuery", indicatorParam],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/indicator/africa/aggregate?indicatorName=${
            indicatorParam || "Population"
          }`
        )
        .then((res: any) => {
          return res?.data;
        }),
  });

  // console.log("afrQuery main.....", afrQuery?.data);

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
        locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa", // add fr and pt conditional
      color: "#367347", // Replace with the desired color
      data: [],
    };

    for (const year in groupedData) {
      transformedData.data.push({
        year: Number(year),
        countryName:
          locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa", // Replace with the actual region name if needed
        value: groupedData[year],
      });
    }

    return [transformedData];
  }
  const regionTr =
    locale === "pt" ? "África" : locale === "fr" ? "Afrique" : "Africa";
  const transformedBarData = (data: any, region = regionTr) => {
    const mostRecentData = data?.at(-1);
    const yearData = data?.find((entry: any) => entry.year === barYear);

    return [
      {
        //year: mostRecentData?.year, // Most recent year
        year: barYear,
        region: regionTr, // Default region or provided region
        //value: mostRecentData?.value, // Value from the most recent year
        value: yearData?.value || null, // Value for the specified year or null if not found
        otherData: transformDataOptimized(afrQuery?.data)[0]?.data, // Original data
      },
    ];
  };

  function transformRegionData(data: any) {
    // Check if data is an array before filtering
    if (!Array.isArray(data)) {
      console.error("Error: Input data is not an array.");
      return null; // Or handle the error differently, e.g., return an empty object
    }
    // Filter out invalid data points
    const filteredData =
      data &&
      data?.filter(
        (item: any) =>
          typeof item.year === "string" && !isNaN(Number(item.year))
      );

    // Group data by year and sum values
    const groupedData = filteredData.reduce((acc: any, curr: any) => {
      const year = Number(curr.year);
      if (!acc[year]) {
        acc[year] = 0;
      }
      acc[year] += curr.totalValue;
      return acc;
    }, {});

    // Create the desired output format
    const result = [
      {
        region: "Africa",
        color: "#367347",
        data: Object.entries(groupedData).map(([year, value]) => ({
          year: Number(year),
          countryName: "Africa", // Assuming 'Africa' is the region name
          value: value,
        })),
      },
    ];

    return result;
  }

  useEffect(() => {
    // if (afrQuery?.data) {}
    //const africaData: any = transformRegionData(afrQuery.data);
    // console.log("afrQuery >", afrQuery?.data);

    const africaData: any = transformDataOptimized(afrQuery?.data);
    //console.log("africaData", africaData);

    locations.length < 1 && setChartData(africaData || []);

    const barData = transformedBarData(
      transformDataOptimized(afrQuery?.data)[0]?.data
    );
    console.log("barData >>>>", barData);
    console.log("bar year", barYear);

    setBarChartData(barData);
  }, [afrQuery?.data, barYear, locations.length]);
  console.log("afrQuery", afrQuery);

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
    if (!afrQuery?.data) return [];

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
  // const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  // const latestLocation = locations?.at(-1) ?? "";
  // const encodedLocation = encodeURIComponent(latestLocation).replace(
  //   /%20/g,
  //   " "
  // );
  //const additionalIndicatorEndpoint = `${baseUrl}jsonapi/node/countries_regions?filter[title][value]=${encodedLocation}&filter[title][operator]=CONTAINS`;
  // const additionalEndpointInd = `drupalconnection/indicators/all-groups/search/process-data?keyword=${IndicatorTitle}&title=${encodedLocation}`;
  // const additionalQuery = useQuery({
  //   queryKey: ["multipleIndicators", locations],
  //   queryFn: async () =>
  //     await customPublicRequest(additionalEndpointInd).then((res: any) => {
  //       return res?.data;
  //     }),
  // });
  // console.log("add>>>", additionalQuery);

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

  function trLineData(inputData: any, colors: any) {
    // Shuffle the colors array to ensure unique colors are assigned
    const shuffledColors = shuffleArray([...colors]);
    let colorIndex = 0;

    return inputData.map((countryData: any) => {
      const color = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;

      // Transform the data into the required format
      // const transformMData = Object.entries(countryData.data).map(
      //   ([year, value]: [string, any]) => ({
      //     year: parseInt(year, 10),
      //     value: transformStrValue(value),
      //   })
      // );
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

      // console.log("transformMData ---", transformMData);

      // // Remove years with null values from the end (2024, 2023, 2022)
      // const filteredData = [];
      // for (let i = transformMData.length - 1; i >= 0; i--) {
      //   const { year, value } = transformMData[i];
      //   if (value !== null || year < 2022) {
      //     filteredData.unshift(transformMData[i]);
      //   }
      // }

      // Remove all years with null values
      const filteredData = transformMData.filter((item) => item.value !== null);

      return {
        region:
          locale === "pt"
            ? countryData.portuguese
            : locale === "fr"
            ? countryData.french
            : countryData.country, // change to countryData.country.englishName after adding object in search
        color: color,
        data: filteredData,
      };
    });
  }

  function trBarData(inputData: any, colors: any) {
    return inputData.map((countryData: any, index: any) => {
      const { country, data } = countryData;

      // Convert the data object into an array of { year, value } pairs
      // const allData = Object.entries(data).map(
      //   ([year, value]: [string, any]) => ({
      //     year: parseInt(year, 10),
      //     // value: value ? parseInt(value.replace(/[^0-9]/g, ""), 10) : null,
      //     value:
      //       typeof value === "string" && value
      //         ? parseInt(value.replace(/[^0-9]/g, ""), 10)
      //         : typeof value === "number"
      //         ? value
      //         : null,
      //   })
      // );
      const allData = Object.entries(data).map(
        ([year, value]: [string, any]) => {
          // Parse the year
          const parsedYear = parseInt(year, 10);

          // Process the value
          let processedValue: number | null = null;

          if (typeof value === "string" && value) {
            // Extract numbers from the string and parse as integer
            const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10);

            // Check if the value is a 3-digit number
            if (numericValue >= 100 && numericValue <= 999) {
              processedValue = numericValue / 10; // Convert to two-digit decimal
            } else {
              processedValue = numericValue; // Keep as is
            }
          } else if (typeof value === "number") {
            processedValue = value; // Keep as is

            // Check if the value is a 3-digit number
            // if (value >= 100 && value <= 999) {
            //   processedValue = value / 10; // Convert to two-digit decimal
            // } else {
            //  processedValue = value; // Keep as is
            //}
          }

          return {
            year: parsedYear,
            value: processedValue,
          };
        }
      );

      // Find the most recent year with a non-null value
      // const mostRecentData = allData
      //   .slice()
      //   .reverse()
      //   .find((entry) => entry.value !== null);

      const yearData = allData?.find((entry: any) => entry.year === barYear);

      console.log("allData ??", allData);

      return {
        country: country, // change to country.englishName
        year: yearData?.year || null,
        value: yearData?.value || null,
        color: colors[index % colors.length],
        otherData: allData,
      };
    });
  }
  //  console.log("locations ch", locations);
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
    indicatorName: IndicatorTitle
      ? underscores(
          IndicatorTitle === "population"
            ? "Population"
            : IndicatorTitle === "atms"
            ? "ATMs"
            : IndicatorTitle
        )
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
      console.log("current data", res?.data);
      const lineData = trLineData(res?.data, colors);
      console.log("structured!!!!!!>>", lineData);

      const sortedData: any = sortDataByYear(lineData);
      console.log("sortedData><", sortedData);

      lineData[0]?.data && setChartData(sortedData);

      // locations.length > 0 && lineData[0]?.data
      //   ? setChartData([...chartData, lineData])
      //   : locations.length < 0 && lineData[0]?.data
      //   ? lineData[0]?.data && setChartData(lineData)
      //   : "";

      const barData = trBarData(res?.data, colors);
      console.log("barData main", barData);
      barData[0]?.otherData && setBarChartData(barData);
      // if (locations.length > 0) {
      //   lineData[0]?.data && setChartData([...chartData, barData]);
      // } else {
      //   barData[0]?.otherData && setBarChartData(barData);
      // }
    },
  });

  useEffect(() => {
    // if (
    //   tags.length > prevTagsLength.current &&
    //   locations.length > prevLocationsLength
    // ) {
    chartsMutation.mutate();
    //}
  }, [addLocation, barYear, locations.length]);

  // useEffect(() => {
  //   if (additionalQuery?.data) {
  //     const structuredData = transformKeywordData(
  //       additionalQuery?.data,
  //       IndicatorTitle?.toLowerCase() || "",
  //       latestLocation
  //     );

  //     setFetchResults((prev) => [...prev, structuredData]);
  //     // console.log("fetchResults", fetchResults);
  //   }
  // }, [additionalQuery?.data]);

  // useEffect(() => {
  //   if (fetchResults) {
  //     const formattedData = fetchResults?.map((array, arrayIndex) => {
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
  //     // console.log("formattedData", formattedData);

  //     const barChartDataRe = fetchResults?.map((array) => {
  //       // Get country name from first item
  //       const countryName = array[0]?.countryName;

  //       // Get most recent entry (last item in array)
  //       const mostRecentData = array[array.length - 1];

  //       //console.log("array <>", array);

  //       return {
  //         country: countryName,
  //         value: mostRecentData?.value,
  //         color: colors[fetchResults.indexOf(array) % colors.length],
  //         otherData: array,
  //       };
  //     });

  //     //console.log("barChartDataRe >", barChartDataRe);

  //     setBarChartData(barChartDataRe);
  //   }
  // }, [fetchResults, locations]);

  //console.log("barChartData", barChartData);

  const indicatorInfoQuery = useQuery({
    queryKey: ["indicatorInfo"],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/find-indicator-description/description/${indicatorParam}`
        )
        .then((res: any) => {
          return res?.data;
        }),
  });

  useEffect(() => {
    setIndicatorInfo(indicatorInfoQuery?.data || "");
  }, [indicatorInfoQuery?.data]);
  console.log("indi info <<", indicatorInfo);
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
  //console.log("tableQuery", tableQuery?.data);

  // new transform function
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
    "Central Republic African",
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
  console.log("tableee query", tableQuery?.data);

  useEffect(() => {
    const transformedData = transformData(tableQuery?.data, excludedCountries);
    //console.log("new transform", transformedData);
    // console.log("transformedData", transformedData);

    setProcTableData(quickSort(transformedData));
  }, [tableQuery?.data]);
  //console.log("history newww", procTableData[1]?.historicalData);
  const handleBarYearChange = (newValue: any) => {
    setBarYear(newValue[0]);
  };

  const handleYearChange = (newValue: any) => {
    setMapYear(newValue[0]);
  };

  // data for map
  //const mapEndpoint = "/drupalconnection/polygon-geojson/enriched/filter";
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

  //console.log("map data", mapQueryAll?.data);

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
      //queryClient.invalidateQueries({ queryKey: ["userCourses"] });
      //console.log("map res 1", res?.data);

      setMapData(res?.data);
    },
  });

  useEffect(() => {
    // mapMutation.mutate();
    //console.log("locations tf?", locations);
    //set map data
    if (mapQueryAll?.data && locations.length < 1) {
      setMapData(mapQueryAll?.data);
      // setMapData([]);
    }
  }, [mapQueryAll?.data, mapYear]);

  useEffect(() => {
    if (locations.length >= 1) {
      mapMutation.mutate();
    }
  }, [locations.length, mapYear]);

  // console.log("map data", mapData);
  // console.log("map data", mapData);

  //console.log("allIndicators", allIndicatorsQuery?.data);

  const topQuery = useQuery({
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
    setIndicatorsList(topQuery?.data);
  }, [topQuery?.data]);
  //console.log("indicatorsList", indicatorsList);

  //const [indicatorState, setIndicatorState] = useContext<any>(IndicatorContext);

  const indicatorSelect = (indicator: any) => {
    // setIndicatorState({
    //   ...indicatorState,
    //   title: convertFieldName(indicator).replace(/\//g, "_"),
    // });
    //localStorage.setItem("currentIndicator", convertFieldName(indicator));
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

  //console.log("allIndicators", allIndicatorsQuery?.data);

  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {currentModal === "Details" ? (
          <Details
            currentIndicator={
              locale === "en"
                ? capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitle || "")
                  )
                : locale === "fr"
                ? capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitlefr || "")
                  )
                : capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitlept || "")
                  )
            }
            indicatorInfo={indicatorInfo}
            handleClose={handleClose}
          />
        ) : currentModal === "Share" ? (
          <ShareModal
            currentChart={currentChart}
            chartData={chartData}
            currentIndicator={
              locale === "en"
                ? capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitle || "")
                  )
                : locale === "fr"
                ? capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitlefr || "")
                  )
                : capitalizeFirstLetter(
                    reverseUnderscores(IndicatorTitlept || "")
                  )
            }
            handleClose={handleClose}
            location={location}
            param={param}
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
                  locale === "en"
                    ? capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitle || "")
                      )
                    : locale === "fr"
                    ? capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitlefr || "")
                      )
                    : capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitlept || "")
                      )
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
                  {locale === "en"
                    ? capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitle || "")
                      )
                    : locale === "fr"
                    ? capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitlefr || "")
                      )
                    : capitalizeFirstLetter(
                        reverseUnderscores(IndicatorTitlept || "")
                      )}
                  {/* {countryOneTitle}
                  {secondCountry !== "" ? ", " + secondCountry : ""} */}
                </h2>
                {indicatorInfo?.input_metric_short_def && (
                  <p>
                    {locale === "en"
                      ? indicatorInfo.input_metric_short_def
                      : locale === "fr"
                      ? indicatorInfo.french_long_definition.substr(0, 70) +
                        "..."
                      : indicatorInfo.portuguese_long_definition.substr(0, 70) +
                        "..."}
                    {indicatorInfo.input_metric_short_def?.length > 200
                      ? "..."
                      : ""}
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
                        isLoading={afrQuery?.isLoading}
                      />
                    )}

                  {currentChart === "bar" &&
                    barChartData &&
                    chartData.length >= 1 && (
                      <>
                        <MainBarChart chartData={barChartData} />
                        {/* {locations.length < 1 && ( */}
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
                                  value={[barYear]}
                                  onValueChange={handleBarYearChange}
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
                        {/* )} */}
                      </>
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
                {/* {tableQuery?.data && ( */}
                {/* <DataTableSingle data={tableQuery?.data?.data} /> */}
                {/* )} */}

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
                  {/* <li>Population size</li> */}
                  {/* {allIndicatorsQuery?.data?.data &&
                    Object.entries(allIndicatorsQuery.data.data)
                      .slice(0, 10)
                      .map(([key, value]) => (
                        <li key={key}>
                          
                          <div
                            style={{ cursor: "pointer" }}
                            onClick={() => indicatorSelect(key)}
                          >
                            {convertFieldName(key)}
                          </div>
                          
                        </li>
                      ))} */}

                  {indicatorsList?.slice(0, 10).map((result: any) => (
                    <li key={result?.english}>
                      <div
                        style={{ cursor: "pointer" }}
                        onClick={() => indicatorSelect(result)}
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
                      </div>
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
