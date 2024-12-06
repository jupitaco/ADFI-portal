import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { formatLargeNumber } from "@/app/utils/format";

import style from "../Indicator.module.scss";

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
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  //const [data, setData] = useState<RegionData[]>([]);
  //const [chartData, setChartData] = useState<RegionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<{
    region: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  const width = 1000;
  const height = 500;
  const margin = { top: 40, right: 120, bottom: 40, left: 70 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    const fetchData = async () => {
      const response = await new Promise<RegionData[]>((resolve) => {
        setTimeout(() => {
          resolve([
            {
              region: "WEST-AFRICA",
              color: "#047857",
              data: [
                { year: 2010, value: 1.2 },
                { year: 2011, value: 1.2 },
                { year: 2012, value: 1.5 },
                { year: 2013, value: 2.5 },
                { year: 2014, value: 2.5 },
                { year: 2015, value: 3.8 },
                { year: 2016, value: 3.8 },
                { year: 2017, value: 5.0 },
                { year: 2018, value: 5.0 },
                { year: 2019, value: 5.0 },
                { year: 2020, value: 6.2 },
                { year: 2021, value: 6.2 },
                { year: 2022, value: 6.2 },
                { year: 2023, value: 7.0 },
                { year: 2024, value: 7.5 },
              ],
            },
            {
              region: "EAST-AFRICA",
              color: "#0369a1",
              data: [
                { year: 2010, value: 2 },
                { year: 2011, value: 2 },
                { year: 2012, value: 5 },
                { year: 2013, value: 5 },
                { year: 2014, value: 5 },
                { year: 2015, value: 8 },
                { year: 2016, value: 3.8 },
                { year: 2017, value: 5.0 },
                { year: 2018, value: 5.0 },
                { year: 2019, value: 5.0 },
                { year: 2020, value: 2 },
                { year: 2021, value: 2 },
                { year: 2022, value: 3.2 },
                { year: 2023, value: 0.5 },
                { year: 2024, value: 5 },
              ],
            },
          ]);
        }, 1000);
      });
      //setData(response);
      // setChartData(response);
      setLoading(false);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (chartData.length > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [chartData]);

  // Fixed data processing
  const allYears = chartData.flatMap((d) => d.data.map((point) => point.year));
  const allValues = chartData.flatMap((d) =>
    d.data.map((point) => point.value)
  );

  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);
  // const minValue = Math.floor(Math.min(...allValues) / 10000000) * 10000000;
  // const maxValue = Math.ceil(Math.max(...allValues) / 10000000) * 10000000;

  // const maxVal = Math.max(...allValues);
  // const minVal = Math.min(...allValues);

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

  const xScale = (x: number) => {
    const paddingFactor = 0.98;
    return ((x - minYear) / (maxYear - minYear)) * (innerWidth * paddingFactor);
  };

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

  if (loading) {
    return <div className={style.loader}>Loading chart data...</div>;
  }

  // const yGridLines = [];
  // for (let i = minValue; i <= maxValue; i += step) {
  //   yGridLines.push(i);
  // }
  const yGridLines = Array.from(
    { length: 8 },
    (_, i) => minValue + i * ((maxValue - minValue) / 7)
  );
  const xGridLines = Array.from(
    { length: 8 },
    (_, i) => minYear + i * Math.ceil((maxYear - minYear) / 7)
  );

  return (
    <>
      <div className={style.chartContainer}>
        <div className="relative bg-white">
          <div className="absolute right-4 top-0 flex items-center gap-2">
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
              {yGridLines.map((value, i) => (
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

              {xGridLines.map((year) => (
                <g key={year}>
                  <text
                    x={xScale(year)}
                    y={innerHeight + 30}
                    textAnchor="middle"
                    className="text-xs text-gray-600 animate-fadeIn"
                  >
                    {year ? year : ""}
                  </text>
                </g>
              ))}

              {/* Trend lines */}
              {chartData.map((region) => {
                const pathLength = 1000;
                return (
                  <g key={region.region}>
                    <path
                      d={generatePathD(region.data)}
                      fill="none"
                      stroke={region.color}
                      strokeWidth="2"
                      strokeDasharray="8, 4, 1, 4"
                      style={{
                        strokeDasharray: isAnimating
                          ? `${pathLength}`
                          : "8, 4, 1, 4",
                        strokeDashoffset: isAnimating ? pathLength : 0,
                        transition: "stroke-dashoffset 2s ease-in-out",
                      }}
                    />

                    {showLabels && region?.region && (
                      // <div
                      //   className="mt-4 "
                      //   style={{
                      //     right: innerWidth - 100,
                      //     top: `${yScale(
                      //       region.data[region.data.length - 1].value
                      //     )}px`,
                      //     transform: "translateY(-50%)",
                      //   }}
                      // >
                      //   <div
                      //     className="relative inline-flex items-center justify-center px-4 py-2"
                      //     style={{
                      //       border: `1px solid ${region.color}`,
                      //       backgroundColor: "white",
                      //       minWidth: "50px",
                      //     }}
                      //   >
                      //     <span
                      //       className="text-sm font-medium"
                      //       style={{ color: region.color }}
                      //     >
                      //       {region.region}
                      //     </span>
                      //   </div>
                      // </div>
                      <g
                        className="mt-4"
                        transform={`translate(${innerWidth - 100}, ${yScale(
                          region?.data[region?.data?.length - 1]?.value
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

                    {/* Hover points */}
                    {region.data.map((point) => (
                      <circle
                        key={`${point.year}-${point.value}`}
                        cx={xScale(point.year)}
                        cy={yScale(point.value)}
                        r="6"
                        fill="transparent"
                        stroke="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() =>
                          setHoveredPoint({
                            region: region.region,
                            point,
                            color: region.color,
                            x: xScale(point.year),
                            y: yScale(point.value),
                          })
                        }
                        onMouseLeave={() => setHoveredPoint(null)}
                      />
                    ))}
                  </g>
                );
              })}

              {/* Hover tooltip */}
              {hoveredPoint && (
                <g
                  transform={`translate(${hoveredPoint.x}, ${
                    hoveredPoint.y - 20
                  })`}
                  className="z-10"
                >
                  <rect
                    x={-60}
                    y={-40}
                    width={120}
                    height={50}
                    fill="white"
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    rx="4"
                  />
                  <text
                    x={0}
                    y={-20}
                    textAnchor="middle"
                    className="text-xs text-gray-500"
                    style={{ fontWeight: "300" }}
                  >
                    {hoveredPoint.region} ({hoveredPoint.point.year})
                  </text>
                  <text
                    x={0}
                    y={1}
                    textAnchor="middle"
                    className="text-sm font-medium"
                    fill={hoveredPoint?.color}
                  >
                    {hoveredPoint?.point?.value > 1e6
                      ? formatLargeNumber(hoveredPoint?.point?.value)
                      : hoveredPoint.point.value.toFixed(1)}
                  </text>
                </g>
              )}
            </g>
          </svg>
        </div>
      </div>
      <div className={style.chartsBottom}></div>
    </>
  );
};

export default MainLineChart;
