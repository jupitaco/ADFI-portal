import React, { useEffect, useState } from "react";

// Define types for table rows
type TableRow = {
  country: string;
  year: string;
  value: string;
};

interface DataTableMainProps {
  data: any;
}

// Component
const DataTableMain: React.FC<DataTableMainProps> = ({ data }) => {
  //const [data, setData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data from the API

  // Safely parse data to extract rows
  const parseDataToRows = (data: Record<string, any>): TableRow[] => {
    return Object.keys(data).map((country) => {
      const countryData = data[country];

      // Ensure data exists and is an array
      if (Array.isArray(countryData)) {
        // Get the most recent year's data
        const latestEntry = countryData
          .filter((entry) => entry.year && entry.field_access_to_electricity)
          .sort((a, b) => parseInt(b.year) - parseInt(a.year))[0];

        // Return row data if valid
        if (latestEntry) {
          return {
            country,
            year: latestEntry.year,
            value: latestEntry.field_access_to_electricity,
          };
        }
      }
      return {
        country,
        year: "N/A",
        value: "N/A",
      };
    });
  };

  // Convert API data into rows
  const tableRows = parseDataToRows(data);

  // Handle loading and error states
  //   if (loading) return <p>Loading...</p>;
  //   if (error) return <p>Error: {error}</p>;

  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ borderBottom: "1px solid #ccc" }}>
          <th style={{ textAlign: "left", padding: "8px" }}>Country</th>
          <th style={{ textAlign: "left", padding: "8px" }}>
            Most Recent Year
          </th>
          <th style={{ textAlign: "left", padding: "8px" }}>Value</th>
        </tr>
      </thead>
      <tbody>
        {tableRows.map((row, index) => (
          <tr key={index} style={{ borderBottom: "1px solid #eee" }}>
            <td style={{ padding: "8px" }}>{row.country}</td>
            <td style={{ padding: "8px" }}>{row.year}</td>
            <td style={{ padding: "8px" }}>{row.value} Million</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTableMain;
