import React from "react";
import { LineChart, Line, YAxis } from "recharts";
import style from "./Country.module.scss";
import { convertFieldName, formatNumber } from "@/app/[locale]/utils/format";
import Image from "next/image";

import green from "./green.svg";
import purple from "./purple.svg";

import { useTranslations } from "next-intl";

interface TimeSeriesData {
  title: string;
  [key: string]: any;
}

interface IndicatorTrendsProps {
  data1: TimeSeriesData[];
  data2: TimeSeriesData[];
  country1Name: string;
  country2Name: string;
}

interface ProcessedCountry {
  name: string;
  recentYear: string;
  recentValue: string | number;
  historicalData: { year: string; value: number }[];
}

interface ProcessedField {
  fieldName: string;
  countries: ProcessedCountry[];
}

const DataTableMulti: React.FC<IndicatorTrendsProps> = ({
  data1,
  data2,
  country1Name,
  country2Name,
}) => {
  //   const processFields = () => {
  //     if (
  //       !Array.isArray(data1) ||
  //       !Array.isArray(data2) ||
  //       !data1.length ||
  //       !data2.length
  //     ) {
  //       return [];
  //     }

  //     const fieldNames = Object.keys(data1[0] || {}).filter(
  //       (key) => key !== "title"
  //     );

  //     const processCountryData = (
  //       data: any,
  //       countryName: any,
  //       fieldName: any
  //     ) => {
  //       const validData = Array.isArray(data) ? data : [];

  //       if (!validData.length) {
  //         return {
  //           name: countryName,
  //           recentYear: "",
  //           recentValue: "",
  //           historicalData: [],
  //         };
  //       }

  //       const sortedData = validData.sort((a, b) => {
  //         const yearA = parseInt(a.title.split("-")[1]);
  //         const yearB = parseInt(b.title.split("-")[1]);
  //         return yearB - yearA;
  //       });

  //       let lastValidValue = "";
  //       const processedData = sortedData.map((item) => {
  //         if (item[fieldName]) {
  //           lastValidValue = item[fieldName];
  //         }
  //         return {
  //           ...item,
  //           [fieldName]: item[fieldName] || lastValidValue,
  //         };
  //       });

  //       const recentEntry = processedData.find((item) => item[fieldName]);
  //       const recentYear = recentEntry ? recentEntry.title.split("-")[1] : "";
  //       const recentValue = recentEntry ? recentEntry[fieldName] : "";

  //       const validHistoricalData = processedData
  //         .filter((item) => item[fieldName])
  //         .map((item) => ({
  //           year: item.title.split("-")[1],
  //           value: parseFloat(item[fieldName]) || 0,
  //         }))
  //         .sort((a, b) => parseInt(a.year) - parseInt(b.year));

  //       return {
  //         name: countryName,
  //         recentYear,
  //         recentValue,
  //         historicalData: validHistoricalData,
  //       };
  //     };

  //     return fieldNames.map((fieldName) => ({
  //       fieldName,
  //       countries: [
  //         processCountryData(data1, country1Name, fieldName),
  //         processCountryData(data2, country2Name, fieldName),
  //       ],
  //     }));
  //   };

  //   const processedFields = processFields();

  //   if (!processedFields.length) {
  //     return <div>No data available</div>;
  //   }

  function cleanValue(value: any): any {
    if (typeof value === "string") {
      // Remove special symbols and leading zeros
      return value
        .replace(/[^0-9.]/g, "") // Remove non-numeric characters except dots
        .replace(/^0+/, ""); // Remove leading zeros
    }
    return value; // Return the value unchanged if it's not a string
  }

  const processFields = () => {
    if (
      !Array.isArray(data1) ||
      !Array.isArray(data2) ||
      !data1.length ||
      !data2.length
    ) {
      return [];
    }
    const fieldNames = Object.keys(data1[0] || {}).filter(
      (key) => key !== "title"
    );

    const processCountryData = (
      data: TimeSeriesData[],
      countryName: string,
      fieldName: string
    ) => {
      const sortedData = [...data].sort((a, b) => {
        const yearA = parseInt(a.title.split("-")[1]);
        const yearB = parseInt(b.title.split("-")[1]);
        return yearB - yearA;
      });

      // Find most recent entry with an actual value
      const recentEntry = sortedData.find((item) => item[fieldName]);

      // Historical data for trend
      const validHistoricalData = sortedData
        .filter((item) => item[fieldName]) // Only include entries with values
        .map((item) => ({
          year: item.title.split("-")[1],
          value: parseFloat(item[fieldName]) || 0,
        }))
        .sort((a, b) => parseInt(a.year) - parseInt(b.year));

      return {
        name: countryName,
        recentYear: recentEntry ? recentEntry.title.split("-")[1] : "",
        recentValue: recentEntry ? cleanValue(recentEntry[fieldName]) : "",
        historicalData: validHistoricalData,
      };
    };

    return fieldNames.map((fieldName) => ({
      fieldName,
      countries: [
        processCountryData(data1, country1Name, fieldName),
        processCountryData(data2, country2Name, fieldName),
      ],
    }));
  };

  const processedFields = processFields();
  // console.log(
  //   "processedFields>>",
  //   typeof processedFields[0]?.countries[0]?.recentValue
  // );
  console.log("processedFields + >>", processedFields);

  const t = useTranslations("SingleCountry");

  if (!processedFields.length) {
    return (
      <div className="mt-6">
        {/* {t("noData")} */}
        Not enough data available.
      </div>
    );
  }

  return (
    <div className={style.table}>
      <div className={style.tableTop}>
        <p>{t("ind")}</p>
        <p>{t("rec")}</p>
        <p>{t("val")}</p>
        <p>{t("trend")}</p>
      </div>
      <>
        {processedFields.map((field, index) => (
          <div className={style.tableItem} key={index}>
            <p>{convertFieldName(field.fieldName)}</p>
            {/* {field.countries.map((country, i) => (
              <div key={i} className="text-sm text-gray-600">
                • {country.name}
              </div>
            ))} */}
            <div className={style.yearsDiv}>
              <div className="flex justify-between">
                <p className="flex">
                  <Image className="mr-1" src={green} alt="green" />
                  {/* {typeof field.countries[0].recentValue === "number"
                    ? field.countries[1].name
                    : field.countries[0].name}{" "} */}
                  {field.countries[0].name} -
                </p>
                <p>{field.countries[0].recentYear || "N/A"}</p>
              </div>
              <div className="flex justify-between">
                <p className="flex">
                  <Image className="mr-1" src={purple} alt="purple" />
                  {/* {typeof field.countries[0].recentValue === "number"
                    ? field.countries[0].name
                    : field.countries[1].name}{" "} */}
                  {field.countries[1].name} -
                </p>
                <p>{field.countries[1].recentYear || "N/A"}</p>
              </div>
            </div>

            <p className={style.countryVals}>
              {field.countries.map((country, i) => (
                <span key={i}>{formatNumber(country.recentValue)}</span>
              ))}
            </p>

            {/* {field.countries.map((country, i) => (
              <div key={i}>{country.recentValue}</div>
            ))} */}

            <div className={style.chart}>
              <LineChart
                width={150}
                height={91}
                margin={{ top: 5, right: 0, bottom: 5, left: 40 }}
              >
                <YAxis hide domain={["auto", "auto"]} />
                {field.countries.map((country, i) => (
                  <Line
                    key={i}
                    type="natural"
                    data={country.historicalData}
                    dataKey="value"
                    stroke={i === 0 ? "#367347" : "#A83EFB"}
                    dot={false}
                  />
                ))}
              </LineChart>
            </div>
          </div>
        ))}
      </>
    </div>
  );
};

export default DataTableMulti;
