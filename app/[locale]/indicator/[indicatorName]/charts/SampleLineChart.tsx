import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { formatLargeNumber } from "@/app/[locale]/utils/format";
import style from "../Indicator.module.scss";
import YearRangeSlider from "./RangeSlider"; // Adjust the import path as needed

interface DataPoint {
  year: number;
  value: number;
}

interface RegionData {
  region: string;
  color: string;
  data: DataPoint[];
}

interface MultiregionChartProps {
  chartData: RegionData[];
  isLoading?: boolean;
}

const MainLineChart = ({
  chartData,
  isLoading = false,
}: MultiregionChartProps) => {
  const [filteredData, setFilteredData] = useState<RegionData[]>(chartData);
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<{
    region: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  const width = 1000;
  const height = 500;
  const margin = { top: 40, right: 120, bottom: 80, left: 70 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    if (chartData.length > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [chartData]);

  const allYears = chartData.flatMap((d) => d.data.map((point) => point.year));
  const allValues = chartData.flatMap((d) =>
    d.data.map((point) => point.value)
  );

  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);

  const xScale = (x: number) =>
    ((x - minYear) / (maxYear - minYear)) * innerWidth;
  const yScale = (y: number) =>
    innerHeight - ((y - minValue) / (maxValue - minValue)) * innerHeight;

  const generatePathD = (points: DataPoint[]) => {
    return points
      .map(
        (point, i) =>
          `${i === 0 ? "M" : "L"} ${xScale(point.year)} ${yScale(point.value)}`
      )
      .join(" ");
  };

  const handleYearRangeChange = (data: RegionData[]) => {
    setFilteredData(data);
  };

  return (
    <>
      <div className={style.chartContainer}>
        <div className="relative bg-white">
          <div className="absolute right-4 top-4 flex items-center gap-2">
            <Switch
              checked={showLabels}
              onCheckedChange={setShowLabels}
              className="bg-gray-200"
              style={{
                backgroundColor: "#367347",
              }}
            />
            <span style={{ color: "#213738" }} className="text-xs">
              Chart labels
            </span>
          </div>

          <div className="ml-8 mb-4 text-xs text-gray-600">Value</div>

          <svg width={width} height={height} className="overflow-visible">
            <g transform={`translate(${margin.left}, ${margin.top})`}>
              {/* Grid lines */}
              {Array.from(
                { length: 8 },
                (_, i) => minValue + i * ((maxValue - minValue) / 7)
              ).map((value, i) => (
                <g key={i}>
                  <line
                    x1={0}
                    y1={yScale(value)}
                    x2={innerWidth}
                    y2={yScale(value)}
                    stroke="#e5e7eb"
                    strokeDasharray="2,2"
                  />
                  <text
                    x={-10}
                    y={yScale(value)}
                    textAnchor="end"
                    alignmentBaseline="middle"
                    className="text-xs text-gray-600 animate-fadeIn"
                  >
                    {formatLargeNumber(value)}
                  </text>
                </g>
              ))}

              {Array.from(
                { length: 8 },
                (_, i) => minYear + i * Math.ceil((maxYear - minYear) / 7)
              ).map((year) => (
                <g key={year}>
                  <text
                    x={xScale(year)}
                    y={innerHeight + 30}
                    textAnchor="middle"
                    className="text-xs text-gray-600 animate-fadeIn"
                  >
                    {year}
                  </text>
                </g>
              ))}

              {/* Trend lines */}
              {filteredData.map((region) => (
                <g key={region.region}>
                  <path
                    d={generatePathD(region.data)}
                    fill="none"
                    stroke={region.color}
                    strokeWidth="2"
                  />

                  {showLabels && (
                    <g
                      transform={`translate(${innerWidth - 100}, ${yScale(
                        region.data[region.data.length - 1].value
                      )})`}
                    >
                      <rect
                        x={0}
                        y={-15}
                        width={80}
                        height={30}
                        fill="white"
                        stroke={region.color}
                        strokeWidth="1"
                      />
                      <text
                        x={40}
                        y={5}
                        textAnchor="middle"
                        fill={region.color}
                        className="text-sm font-medium"
                      >
                        {region.region}
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
      <div className={style.chartsBottom}>
        <YearRangeSlider
          formattedData={chartData}
          onYearRangeChange={handleYearRangeChange}
        />
      </div>
    </>
  );
};

export default MainLineChart;
