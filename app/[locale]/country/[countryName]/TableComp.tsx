import { convertFieldName } from "@/app/[locale]/utils/format";
import React from "react";
import { LineChart, Line, YAxis } from "recharts";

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

const IndicatorTrendsTable = ({ data }: { data: TimeSeriesData[] }) => {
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

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          <th className="border p-2">Indicator</th>
          <th className="border p-2">Most Recent Year</th>
          <th className="border p-2">Value</th>
          <th className="border p-2">Trend</th>
        </tr>
      </thead>
      <tbody>
        {processedFields.map((field, index) => (
          <tr key={index}>
            <td className="border p-2">{convertFieldName(field.fieldName)}</td>
            <td className="border p-2">{field.recentYear || "N/A"}</td>
            <td className="border p-2">{field.recentValue || "N/A"}</td>
            <td className="border p-2">
              <LineChart width={100} height={50} data={field.historicalData}>
                <YAxis hide domain={["auto", "auto"]} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#8884d8"
                  dot={false}
                />
              </LineChart>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default IndicatorTrendsTable;
