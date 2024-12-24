import React from "react";
import { LineChart, Line, YAxis } from "recharts";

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

const IndicatorTrendsTable: React.FC<IndicatorTrendsProps> = ({
  data1,
  data2,
  country1Name,
  country2Name,
}) => {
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
      data: any,
      countryName: any,
      fieldName: any
    ) => {
      const validData = Array.isArray(data) ? data : [];

      if (!validData.length) {
        return {
          name: countryName,
          recentYear: "",
          recentValue: "",
          historicalData: [],
        };
      }

      const sortedData = validData.sort((a, b) => {
        const yearA = parseInt(a.title.split("-")[1]);
        const yearB = parseInt(b.title.split("-")[1]);
        return yearB - yearA;
      });

      let lastValidValue = "";
      const processedData = sortedData.map((item) => {
        if (item[fieldName]) {
          lastValidValue = item[fieldName];
        }
        return {
          ...item,
          [fieldName]: item[fieldName] || lastValidValue,
        };
      });

      const recentEntry = processedData.find((item) => item[fieldName]);
      const recentYear = recentEntry ? recentEntry.title.split("-")[1] : "";
      const recentValue = recentEntry ? recentEntry[fieldName] : "";

      const validHistoricalData = processedData
        .filter((item) => item[fieldName])
        .map((item) => ({
          year: item.title.split("-")[1],
          value: parseFloat(item[fieldName]) || 0,
        }))
        .sort((a, b) => parseInt(a.year) - parseInt(b.year));

      return {
        name: countryName,
        recentYear,
        recentValue,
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

  if (!processedFields.length) {
    return <div>No data available</div>;
  }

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
            <td className="border p-2">
              <div>{field.fieldName}</div>
              {field.countries.map((country, i) => (
                <div key={i} className="text-sm text-gray-600">
                  • {country.name}
                </div>
              ))}
            </td>
            <td className="border p-2">
              {field.countries.map((country, i) => (
                <div key={i}>{country.recentYear}</div>
              ))}
            </td>
            <td className="border p-2">
              {field.countries.map((country, i) => (
                <div key={i}>{country.recentValue}</div>
              ))}
            </td>
            <td className="border p-2">
              <LineChart
                width={100}
                height={50}
                margin={{ top: 5, right: 5, bottom: 5, left: 5 }}
              >
                <YAxis hide domain={["auto", "auto"]} />
                {field.countries.map((country, i) => (
                  <Line
                    key={i}
                    type="monotone"
                    data={country.historicalData}
                    dataKey="value"
                    stroke={i === 0 ? "#8884d8" : "#82ca9d"}
                    dot={false}
                  />
                ))}
              </LineChart>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default IndicatorTrendsTable;
