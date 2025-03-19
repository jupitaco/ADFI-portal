import { formatLargeNumber } from "@/app/[locale]/utils/format";
import React, { useState, useEffect } from "react";
import YearRangeSlider from "./RangeSlider";
import noData from "./noData.svg";

import style from "../Indicator.module.scss";
import Image from "next/image";

interface BarData {
  country: string;
  region: string;
  value: number;
  color: string | null;
  otherData: any;
}
interface DataPoint {
  country: string;
  region: string;
  value: number;
  color: string | null;
  otherData: any;
}

// interface MultiregionChartProps {
//   chartData: RegionData[];
// }

const AfricanCountriesChart = ({ chartData }: any) => {
  const [hoveredBar, setHoveredBar] = useState<BarData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<DataPoint[]>(chartData);

  function isWidthLessThanOrEqual840() {
    return window.innerWidth <= 840 && window.innerWidth > 550;
  }

  // Chart dimensions
  const width = isWidthLessThanOrEqual840() ? 700 : 900;
  const height = 500;
  const margin = { top: 50, right: 40, bottom: 30, left: 60 };
  //const margin = { top: 40, right: 120, bottom: 40, left: 70 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  console.log("bar data >> ", chartData);

  // const handleYearRangeChange = (data: DataPoint[]) => {
  //   setData(data);
  // };

  //
  useEffect(() => {
    setData(chartData);
    // filtered
  }, [chartData]);

  useEffect(() => {
    // Simulate data loading for animation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Calculate scales
  const maxValue = Math.ceil(Math.max(...data.map((d) => d.value)));
  const minValue = Math.floor(Math.min(...data.map((d) => d.value)));
  const barWidth = (innerWidth / data.length) * 0.7;
  const barSpacing = (innerWidth / data.length) * 0.3;

  //const maxValue = Math.ceil(Math.max(...allValues) / 10) * 10;

  // const maxVal = Math.ceil(Math.max(...data.map((d) => d.value)));
  // const minVal = Math.ceil(Math.max(...data.map((d) => d.value)));

  // let step, minValue, maxValue;

  // if (maxVal > 10000000) {
  //   step = 10000000;
  //   minValue = Math.floor(minVal / 10000000) * 10000000;
  //   maxValue = Math.ceil(maxVal / 10000000) * 10000000;
  // } else if (maxVal > 10000) {
  //   step = 10000;
  //   minValue = Math.floor(minVal / 10000) * 10000;
  //   maxValue = Math.ceil(maxVal / 10000) * 10000;
  // } else {
  //   step = 10;
  //   minValue = Math.floor(minVal / 10) * 10;
  //   maxValue = Math.ceil(maxVal / 10) * 10;
  // }
  const range = maxValue - minValue;

  const calculateStep = (range: number) => {
    if (range < 100) {
      return 5; // Step in tens
    } else if (range < 1000) {
      return 100; // Step in hundreds
    } else if (range < 10000) {
      return 1000; // Step in thousands
    } else if (range < 100000) {
      return 5000; // Step in tens of thousands
    } else if (range < 1000000) {
      return 50000; // Step in hundreds of thousands
    } else if (range < 10000000) {
      return 500000; // Step in millions
    } else if (range < 100000000) {
      return 10000000; // Step in tens of millions
    } else if (range < 300000000) {
      return 20000000; // Step in tens of millions
    } else if (range < 1000000000) {
      return 50000000; // Step in hundreds of millions
    } else {
      return 200000000; // Step in billions
    }
  };

  const generateYTicks = (range: number, maxValue: number) => {
    const step = calculateStep(range);
    const yTicks = [];
    for (let value = minValue; value <= maxValue; value += step) {
      yTicks.push(value);
    }
    return yTicks;
  };

  //const yTicks = generateYTicks(range, maxValue);
  const step = calculateStep(range);

  // Generate Y-axis ticks
  // const yTicks = Array.from({ length: 8 }, (_, i) => (i * maxValue) / 7);
  const yTicks = Array.from(
    { length: 12 },
    (_, i) => Math.round((minValue + i * (range / 11)) / step) * step
  );

  //console.log("data....", data);

  function sortByCountry(data: any) {
    //return [...data].sort((a, b) => a.country.localeCompare(b.country));
    return [...data].sort((a, b) => {
      // Get location value (either country or region) for a
      const locationA = a.country ?? a.region ?? "";

      // Get location value (either country or region) for b
      const locationB = b.country ?? b.region ?? "";

      // Handle cases where both locations might be empty
      if (!locationA && !locationB) return 0;
      if (!locationA) return 1; // Move empty values to the end
      if (!locationB) return -1; // Move empty values to the end

      return locationA.localeCompare(locationB);
    });
  }

  const sorted = sortByCountry(data);

  //console.log("hoveredBar", hoveredBar);

  return (
    <>
      <div className="relative bg-white ">
        {chartData[0].value !== null ? (
          <>
            <div className="mt-4 ml-4 mb-11 text-xs text-#525252">Value</div>

            <svg width={width} height={height} className="overflow-visible">
              <g transform={`translate(${margin.left}, ${margin.top})`}>
                {/* Grid lines and Y-axis labels */}
                {yTicks.map((tick, i) => (
                  <g key={i}>
                    <line
                      x1={0}
                      y1={innerHeight * (1 - tick / maxValue)}
                      x2={innerWidth}
                      y2={innerHeight * (1 - tick / maxValue)}
                      stroke="#e5e7eb"
                      strokeDasharray="2,2"
                      className="opacity-0 animate-fadeIn"
                      style={{
                        animationDelay: `${i * 100}ms`,
                        animationFillMode: "forwards",
                      }}
                    />
                    <text
                      x={-10}
                      y={innerHeight * (1 - tick / maxValue)}
                      textAnchor="end"
                      alignmentBaseline="middle"
                      className="text-xs text-gray-600 opacity-0 animate-fadeIn"
                      style={{
                        animationDelay: `${i * 100}ms`,
                        animationFillMode: "forwards",
                      }}
                    >
                      {tick && formatLargeNumber(tick)}
                    </text>
                  </g>
                ))}

                {/* Bars */}
                {sorted.map((d, i) => (
                  <g key={d.country || d.region}>
                    <rect
                      x={i * (barWidth + barSpacing)}
                      y={
                        !isLoading
                          ? innerHeight * (1 - d.value / maxValue)
                          : innerHeight
                      }
                      width={barWidth}
                      height={
                        !isLoading ? innerHeight * (d.value / maxValue) : 0
                      }
                      fill="#367347"
                      className="cursor-pointer transition-all duration-300 ease-out"
                      style={{
                        transitionDelay: `${i * 100}ms`,
                        transform:
                          hoveredBar?.country === d.country ||
                          hoveredBar?.region === d.region
                            ? "scaleY(1.02)"
                            : "scaleY(1)",
                        transformOrigin: "bottom",
                      }}
                      onMouseEnter={() => setHoveredBar(d)}
                      onMouseLeave={() => setHoveredBar(null)}
                    />

                    {/* Country labels */}
                    <text
                      x={i * (barWidth + barSpacing) + barWidth / 2}
                      y={innerHeight + 20}
                      textAnchor="middle"
                      className="text-xs text-gray-600 opacity-0 animate-fadeIn"
                      style={{
                        animationDelay: `${(data.length + i) * 100}ms`,
                        animationFillMode: "forwards",
                      }}
                    >
                      {d.country || d.region}
                      {chartData[0]?.year && ` (${chartData[0]?.year})`}
                    </text>
                  </g>
                ))}

                {/* Hover tooltip */}
                {hoveredBar && (
                  <g
                    transform={`translate(
                ${
                  sorted.findIndex((d) => d.country === hoveredBar.country) *
                    (barWidth + barSpacing) +
                  barWidth / 2
                }, 
                 ${innerHeight * (1 - hoveredBar.value / maxValue) - 20}
              )`}
                    className="animate-fadeIn"
                  >
                    <rect
                      x={-50}
                      y={-40}
                      width={100}
                      height={40}
                      fill="white"
                      stroke="#e5e7eb"
                      strokeWidth="1"
                      rx="4"
                      className="filter drop-shadow-sm"
                    />
                    <text
                      x={0}
                      y={-25}
                      textAnchor="middle"
                      className="text-xs text-gray-600"
                    >
                      {hoveredBar.country || hoveredBar.region}
                    </text>
                    <text
                      x={0}
                      y={-10}
                      textAnchor="middle"
                      className="text-xs font-medium text-emerald-700"
                    >
                      {hoveredBar?.value &&
                        formatLargeNumber(hoveredBar?.value)}
                    </text>
                  </g>
                )}
              </g>
            </svg>
          </>
        ) : (
          <div className={style.noData}>
            <div className={style.ndBx}>
              <Image src={noData} alt="No Data" />
              <p>No data available</p>
            </div>
          </div>
        )}

        {/* Add required styles */}
        <style jsx>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
          }
        `}</style>
      </div>
    </>
  );
};

export default AfricanCountriesChart;
