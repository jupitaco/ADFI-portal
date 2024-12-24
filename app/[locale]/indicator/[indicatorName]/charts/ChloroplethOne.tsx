import React, { useState } from "react";
import { Card } from "@/components/ui/card";

// Define TypeScript interfaces
interface CountryData {
  id: string;
  value: number;
  name: string;
}

interface MapProps {
  data?: CountryData[];
  selectedYear?: number;
}

const ClMap = ({ data = [], selectedYear = 2024 }: MapProps) => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  // Color scale function
  const getColor = (value: number | null) => {
    if (!value) return "rgb(214, 214, 214)";
    if (value >= 5.1) return "rgb(22, 78, 59)";
    if (value >= 4.1) return "rgb(30, 98, 74)";
    if (value >= 3.1) return "rgb(38, 118, 89)";
    if (value >= 2.1) return "rgb(46, 138, 104)";
    if (value >= 1.1) return "rgb(54, 158, 119)";
    return "rgb(214, 214, 214)";
  };

  // Get value for a country with null safety
  const getValue = (countryId: string): number | null => {
    const country = data?.find((d) => d.id === countryId);
    return country?.value ?? null;
  };

  // Get country name with null safety
  const getCountryName = (countryId: string): string => {
    const country = data?.find((d) => d.id === countryId);
    return country?.name ?? countryId;
  };

  // Handle country click
  const handleCountryClick = (countryId: string) => {
    setSelectedCountry(countryId);
  };

  // Sample country paths - in real implementation, you'd import these from GeoJSON
  const samplePaths = [
    {
      id: "NGA",
      d: "M500,500 L600,600", // This is a placeholder path
      name: "Nigeria",
    },
  ];

  return (
    <Card className="p-6 w-full max-w-4xl">
      <div className="flex justify-between mb-4">
        <div className="space-x-4">
          <button className="px-4 py-2 bg-gray-200 rounded">Line chart</button>
          <button className="px-4 py-2 bg-gray-200 rounded">Bar chart</button>
          <button className="px-4 py-2 bg-green-700 text-white rounded">
            Map
          </button>
          <button className="px-4 py-2 bg-gray-200 rounded">
            View as Table
          </button>
        </div>
        <div className="space-x-4">
          <button className="px-4 py-2 bg-gray-200 rounded">Share</button>
          <button className="px-4 py-2 bg-gray-200 rounded">Details</button>
        </div>
      </div>

      <div className="mb-4">
        <span className="text-sm text-gray-600">Map zoom</span>
        <div className="space-x-2 mt-1">
          <button className="w-8 h-8 bg-green-700 text-white rounded flex items-center justify-center">
            +
          </button>
          <button className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center">
            −
          </button>
        </div>
      </div>

      <div className="relative">
        <svg viewBox="0 0 1000 1000" className="w-full h-auto">
          {samplePaths.map((country) => (
            <path
              key={country.id}
              d={country.d}
              fill={getColor(getValue(country.id))}
              stroke="#fff"
              strokeWidth="1"
              onClick={() => handleCountryClick(country.id)}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            />
          ))}
        </svg>

        {selectedCountry && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-2 rounded shadow">
            <div>{getCountryName(selectedCountry)}</div>
            <div>{getValue(selectedCountry)} Million</div>
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex justify-between items-center">
          <span>Million</span>
        </div>
        <div className="grid grid-cols-6 gap-1 mt-2">
          {[
            "5.1 - 6.0",
            "4.1 - 5.0",
            "3.1 - 4.0",
            "2.1 - 3.0",
            "1.1 - 2.0",
            "0 - 1.0",
          ].map((range, i) => (
            <div key={range} className="flex items-center space-x-2">
              <div
                className="w-4 h-8"
                style={{
                  backgroundColor: getColor(5.1 - i),
                }}
              />
              <span className="text-sm">{range}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-gray-600">
        As of last update, 2022
      </div>
    </Card>
  );
};

export default ClMap;
