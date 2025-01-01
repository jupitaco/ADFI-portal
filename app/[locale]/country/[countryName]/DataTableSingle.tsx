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
  const processFields = (data: TimeSeriesData[]) => {
    // Sort by year descending
    const sortedData = [...data].sort((a, b) => {
      const yearA = parseInt(a.title.split("-")[1]);
      const yearB = parseInt(b.title.split("-")[1]);
      return yearB - yearA;
    });

    // Get field names excluding title
    const fieldNames = Object.keys(sortedData[0] || {}).filter(
      (key) => key !== "title"
    );

    // Process each field
    return fieldNames.map((fieldName) => {
      // Find most recent non-empty value and year
      const recentEntry = sortedData.find((item) => item[fieldName]);
      const recentYear = recentEntry ? recentEntry.title.split("-")[1] : "";
      const recentValue = recentEntry ? recentEntry[fieldName] : "";

      // Get historical data for trend
      const historicalData = sortedData.map((item) => ({
        year: item.title.split("-")[1],
        value: item[fieldName] || 0,
      }));

      return {
        fieldName,
        recentYear,
        recentValue,
        historicalData,
      };
    });
  };

  const processedFields = processFields(data);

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
              <LineChart width={100} height={91} data={field.historicalData}>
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
      </>
    </div>
  );
};

export default DataTableSingle;
