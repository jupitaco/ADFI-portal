import React from "react";

interface ContinentData {
  title: string;
  attributes: any;
}

interface Props {
  data: ContinentData[];
  continent: string;
}

const ContinentYearDisplay: React.FC<Props> = ({ data, continent }) => {
  // Filter for continent data and sort by year
  const continentData = data
    ?.filter((item: any) => {
      const words = item.title.split(/[\s-]+/);
      return words[0] === continent && words.length > 1;
    })
    .sort((a: any, b: any) => {
      const yearA = parseInt(a.title.split(/[\s-]+/).pop() || "0");
      const yearB = parseInt(b.title.split(/[\s-]+/).pop() || "0");
      return yearA - yearB;
    });

  console.log("cont data", continentData);

  // Process data to handle missing amounts
  const processedData = continentData?.map((item: any, index: any) => {
    const year = item.title.split(/[\s-]+/).pop() || "";
    let amount = item?.field_population;

    // If amount is missing, get from previous year
    if (!amount && index > 0) {
      amount = continentData[index - 1].attributes?.field_population;
    }

    return {
      year,
      amount,
    };
  });

  console.log("processedData", processedData);

  return (
    <div className="space-y-2">
      {processedData?.map((item: any, index: any) => (
        <div key={index} className="p-4 bg-white rounded shadow">
          <div className="flex justify-between items-center">
            <span className="font-medium">{item.year}</span>
            <span className="text-gray-600">
              {item?.amount?.toLocaleString() || "No data available"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContinentYearDisplay;
