import { convertFieldName, formatNumber } from "@/app/[locale]/utils/format";
import React from "react";
import { LineChart, Line, YAxis } from "recharts";
import style from "./Country.module.scss";

import { useTranslations } from "next-intl";

interface TimeSeriesData {
  title: string;
  [key: string]: any;
}

interface ProcessedField {
  fieldName: string;
  recentYear: string;
  recentValue: string | number;
  historicalData: { year: string; value: any }[];
}

const DataTableSingle = ({ data }: { data: TimeSeriesData[] }) => {
  if (!Array.isArray(data) || !data.length) {
    return [];
  }

  //console.log("this data", data);

  const processFields = (data: TimeSeriesData[]) => {
    // // Sort by year descending
    // const sortedData = [...data].sort((a, b) => {
    //   const yearA = parseInt(a.title.split("-")[1]);
    //   const yearB = parseInt(b.title.split("-")[1]);
    //   return yearB - yearA;
    // });

    // // Get field names excluding title
    // const fieldNames = Object.keys(sortedData[0] || {}).filter(
    //   (key) => key !== "title"
    // );

    // console.log("fieldNames ..", fieldNames);

    // // Process each field
    // return fieldNames.map((fieldName) => {
    //   // Find most recent non-empty value and year
    //   const recentEntry = sortedData.find((item) => item[fieldName]);
    //   const recentYear = recentEntry ? recentEntry.title.split("-")[1] : "";
    //   const recentValue = recentEntry ? recentEntry[fieldName] : "";

    //   // Get historical data for trend
    //   const historicalData = sortedData.map((item) => ({
    //     year: item.title.split("-")[1],
    //     value: item[fieldName] || 0,
    //   }));

    //   return {
    //     fieldName,
    //     recentYear,
    //     recentValue,
    //     historicalData,
    //   };
    // });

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
        fieldName,
        recentYear,
        recentValue,
        historicalData,
      };
    });
  };

  const processedFields = data ? processFields(data) : [];

  //console.log("processedFields <", processedFields);

  const t = useTranslations("SingleCountry");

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
            <p>{field.recentYear || "N/A"}</p>
            <p>
              {" "}
              <span>{formatNumber(field.recentValue)}</span>
            </p>
            <div className={style.chart}>
              {field.historicalData.length > 0 ? (
                <LineChart width={100} height={91} data={field.historicalData}>
                  <YAxis hide domain={["auto", "auto"]} />
                  <Line
                    type="natural"
                    dataKey="value"
                    stroke="#367347"
                    dot={false}
                  />
                </LineChart>
              ) : (
                <p>{t("noData")}</p>
              )}
            </div>
          </div>
        ))}
      </>
    </div>
  );
};

export default DataTableSingle;
