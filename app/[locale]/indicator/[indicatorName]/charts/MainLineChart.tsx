import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { formatLargeNumber } from "@/app/[locale]/utils/format";
import YearRangeSlider from "./RangeSlider";
import style from "../Indicator.module.scss";
import { useTranslations } from "next-intl";
import Image from "next/image";
import noData from "./noData.svg";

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
  type?: string;
}

const MainLineChart = ({
  chartData,
  isLoading,
  type,
}: MultiregionChartProps) => {
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [filteredData, setFilteredData] = useState<RegionData[]>(chartData);
  //const [xGridLines, setXGridLines] = useState<any>();
  const [numValues, setNumValues] = useState(12);

  //const [data, setData] = useState<RegionData[]>([]);

  const [loading, setLoading] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<{
    region: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    setFilteredData(chartData);
    // filtered
  }, [chartData]);

  //console.log("chart data", chartData);

  useEffect(() => {
    if (chartData.length > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [chartData]);

  function isWidthLessThanOrEqual1024() {
    return window.innerWidth <= 1024 && window.innerWidth > 840;
  }
  function isWidthLessThanOrEqual840() {
    return window.innerWidth <= 840 && window.innerWidth > 550;
  }
  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  // Fixed data processing
  const allYears = filteredData.flatMap((d) =>
    d.data.map((point) => point.year)
  );
  const allValues = filteredData.flatMap((d) =>
    d.data.map((point) => point.value)
  );

  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);

  const minValue = Math.floor(Math.min(...allValues) / 10) * 10;
  const maxValue = Math.ceil(Math.max(...allValues) / 10) * 10;

  const range = maxValue - minValue;

  const width = isWidthLessThanOrEqual1024()
    ? 900
    : isWidthLessThanOrEqual840()
    ? 750
    : 1000;
  const height = 500;
  const margin =
    range > 1000 && range < 5000
      ? { top: 90, right: 140, bottom: 60, left: 70 }
      : { top: 30, right: 130, bottom: 40, left: 70 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  // let step, minValue, maxValue;

  const xScale = (x: number) => {
    const paddingFactor = 0.98;
    return ((x - minYear) / (maxYear - minYear)) * (innerWidth * paddingFactor);
  };
  // const xScale = (x: number) => {
  //   const paddingFactor = 0.95; // Reduced from 0.98 to create more right padding
  //   const fixedOffset = 15; // Additional fixed offset
  //   return (
  //     ((x - minYear) / (maxYear - minYear)) * (innerWidth * paddingFactor) +
  //     fixedOffset
  //   );
  // };

  const yScale = (y: number) =>
    innerHeight - ((y - minValue) / (maxValue - minValue)) * innerHeight;

  const generatePathD = (points: DataPoint[]) => {
    return points
      ?.map(
        (point, i) =>
          `${i === 0 ? "M" : "L"} ${xScale(point.year)} ${yScale(point.value)}`
      )
      .join(" ");
  };

  if (loading) {
    return <div className={style.loader}>Loading chart data...</div>;
  }

  // Calculate the step size for the grid based on a meaningful range

  let step;

  // Choose a step size based on the magnitude of the range -- fives
  if (range < 100) {
    //100
    step = 5; // Step in tens
  } else if (range < 300) {
    step = 20; // Step is less than 300
  } else if (range < 1000) {
    //1,000
    step = 50; // Step in hundreds
  } else if (range < 5000) {
    //10,000
    step = 500;
  } else if (range < 10000) {
    //10,000
    step = 1000; // Step in thousands
  } else if (range < 100000) {
    //100,000
    step = 5000; // Step in tens of thousands
  } else if (range < 1000000) {
    //1,000,000
    step = 50000; // Step in hundreds of thousands
  } else if (range < 10000000) {
    //10,000,000
    step = 500000; // Step in millions
  } else if (range < 100000000) {
    //100,000,000
    step = 10000000; // Step in tens of millions
  } else if (range < 300000000) {
    //300,000,000
    step = 20000000; // Step in tens of millions
  } else if (range < 1000000000) {
    //1,000,000,000
    step = 50000000; // Step in hundreds of millions
  } else {
    //10,000,000,000
    step = 200000000; // Step in billions
  }

  useEffect(() => {
    if (range < 100) {
      //setNumValues(Math.ceil(range / step));
      setNumValues(16);
    } else {
      setNumValues(12);
    }
  }, [range]);

  const yGridLines = Array.from(
    { length: numValues },
    (_, i) =>
      Math.round((minValue + i * (range / (numValues - 1))) / step) * step
  );

  const xGridLines = Array.from(
    { length: isWidthLessThanOrEqual840() ? 8 : 12 }, // Use 7 to revert
    (_, i) => minYear + i * Math.ceil((maxYear - minYear) / 10) // USE 7 or 8 to revert
  );
  //console.log("x lines", xGridLines);

  const handleYearRangeChange = (data: RegionData[]) => {
    setFilteredData(data);
  };
  const renderedGroups: any = [];
  const x = innerWidth - 100;
  const y = 0;
  function checkAndAdjustOverlap(newG: any, x: any) {
    for (const existingG of renderedGroups) {
      const isOverlapping =
        x < existingG.x + existingG.width &&
        newG.x + newG.width > existingG.x &&
        newG.y < existingG.y + existingG.height &&
        newG.y + newG.height > existingG.y;

      if (isOverlapping) {
        // Adjust x position to avoid overlap
        newG.x = existingG.x + existingG.width + 10; // Add some padding
      }
    }

    renderedGroups.push(newG); // Add the new <g> position to the array
    return newG.x;
  }

  // Define size for <g>
  const gWidth = 80;
  const gHeight = 30;

  // New function to calculate label positions
  // Enhanced label position calculation
  // New helper functions and enhanced label position calculation
  const calculateLabelPositions = (data: RegionData[]) => {
    const LABEL_HEIGHT = 40;
    const MIN_VERTICAL_GAP = 35; // Minimum gap between labels
    const positions: { [key: string]: number } = {};

    // Sort regions by their final y-value from top to bottom
    const sortedRegions = [...data].sort((a, b) => {
      const aValue = a.data[a.data.length - 1]?.value || 0;
      const bValue = b.data[b.data.length - 1]?.value || 0;
      return bValue - aValue;
    });

    const checkOverlap = (newY: number, region: string): boolean => {
      return Object.entries(positions).some(([existingRegion, existingY]) => {
        if (existingRegion === region) return false;
        return Math.abs(existingY - newY) < MIN_VERTICAL_GAP;
      });
    };

    const findNonOverlappingPosition = (
      baseY: number,
      region: string
    ): number => {
      let newY = baseY;
      let offset = MIN_VERTICAL_GAP;
      let iterations = 0;
      const maxIterations = 50; // Prevent infinite loops

      while (checkOverlap(newY, region) && iterations < maxIterations) {
        // Alternate between moving up and down from the base position
        const direction = iterations % 2 === 0 ? 1 : -1;
        const distance = Math.ceil(iterations / 2) * offset * direction;
        newY = baseY + distance;
        iterations++;
      }

      return newY;
    };

    sortedRegions.forEach((region) => {
      const baseY = yScale(region.data[region.data.length - 1]?.value || 0);
      positions[region.region] = findNonOverlappingPosition(
        baseY,
        region.region
      );
    });

    return positions;
  };

  const labelPositions = calculateLabelPositions(filteredData);

  const t = useTranslations("SingleIndicator");

  //console.log("xGridlines", xGridLines);

  return (
    <div id="shareChartBox" className="bg-white">
      {chartData[0]?.data?.length > 0 ? (
        <>
          <div className={style.chartContainer}>
            <div className="relative bg-white">
              <div className="absolute right-4 top-0 flex items-center gap-2">
                <Switch
                  checked={showLabels}
                  onCheckedChange={setShowLabels}
                  className="bg-gray-200"
                  // style={{
                  //   backgroundColor: "#367347",
                  // }}
                />
                <span style={{ color: "#213738" }} className="text-xs">
                  {t("labels")}
                </span>
              </div>

              <div className="ml-8 mb-7 text-xs text-gray-600">
                {t("value")} {type && `: ${type}`}
              </div>

              {yGridLines && xGridLines ? (
                <svg width={width} height={height} className="overflow-visible">
                  <g transform={`translate(${margin.left}, ${margin.top})`}>
                    {/* Grid lines */}
                    {yGridLines.map((value, i) =>
                      range > 1000 && range < 5000 ? (
                        <g
                          key={i}
                          style={{ border: "1px solid red", marginTop: "50px" }}
                        >
                          <line
                            x1={0}
                            y1={yScale(value - 10)}
                            x2={innerWidth}
                            y2={yScale(value - 10)}
                            stroke="#e5e7eb"
                            strokeDasharray="2,2"
                          />

                          <text
                            x={-10}
                            y={yScale(value - 10)}
                            textAnchor="end"
                            alignmentBaseline="middle"
                            className="text-xs text-gray-600 animate-fadeIn"
                          >
                            {value ? formatLargeNumber(value) : ""}{" "}
                            {/* {yScale(value)} */}
                          </text>
                        </g>
                      ) : (
                        <g key={i} style={{ marginTop: "50px" }}>
                          <line
                            x1={20}
                            // x1={0}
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
                            {value ? formatLargeNumber(value) : ""}{" "}
                            {/* {yScale(value)} */}
                          </text>
                        </g>
                      )
                    )}
                    {yGridLines.length === 0 && (
                      <div className={style.noData}>
                        <p>No data</p>
                      </div>
                    )}

                    {Array.from(new Set(xGridLines)).map((year: any) => (
                      <g key={year}>
                        <text
                          x={xScale(year) + 20}
                          y={innerHeight + 35}
                          textAnchor="middle"
                          className="text-xs text-gray-600 animate-fadeIn"
                        >
                          {year ? year : ""}
                        </text>
                      </g>
                    ))}
                    {/* Trend lines */}
                    {filteredData.map((region) => {
                      const pathLength = 0;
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
                            <g
                              className={style.label}
                              transform={`translate(${innerWidth - 50}, ${
                                labelPositions[region.region]
                              })`}
                              onMouseEnter={() => {
                                setHoveredPoint({
                                  region: region.region,
                                  point: region.data[region.data.length - 1],
                                  color: region.color,
                                  x: xScale(
                                    region.data[region.data.length - 1].year
                                  ),
                                  y: yScale(
                                    region.data[region.data.length - 1].value
                                  ),
                                });
                              }}
                              onMouseLeave={() => {
                                setHoveredPoint(null);
                              }}
                            >
                              <rect
                                x={-10}
                                y={-15} // Changed from y={-10} to better center the text
                                width={80}
                                height={30}
                                fill="white"
                                stroke={region.color}
                                strokeWidth="1"
                                style={{ transition: "all 0.3s ease" }}
                              />

                              {Math.abs(
                                labelPositions[region.region] -
                                  yScale(
                                    region.data[region.data.length - 1]
                                      ?.value || 0
                                  )
                              ) > 5 && (
                                <path
                                  d={`M -10 0 L -30 ${
                                    yScale(
                                      region.data[region.data.length - 1]
                                        ?.value || 0
                                    ) - labelPositions[region.region]
                                  }`}
                                  stroke={region.color}
                                  strokeWidth="1"
                                  fill="none"
                                  strokeDasharray="3,3"
                                />
                              )}

                              <text
                                x={30}
                                y={4} // Changed from y={9} to better center the text vertically
                                textAnchor="middle"
                                fill={region.color}
                                className="text-xs font-medium animate-fadeIn"
                              >
                                {region.region.length > 10
                                  ? `${region.region.substring(0, 10)}...`
                                  : region.region}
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
                            : hoveredPoint?.point?.value?.toFixed(1)}
                        </text>
                      </g>
                    )}
                  </g>
                </svg>
              ) : (
                <div className={style.noData}>
                  <p>No Data</p>
                </div>
              )}
            </div>
          </div>
          <div className={style.chartsBottom}>
            <YearRangeSlider
              formattedData={chartData}
              onYearRangeChange={handleYearRangeChange}
            />
          </div>
        </>
      ) : (
        <>
          <div className={style.noData}>
            <div className={style.ndBx}>
              <Image src={noData} alt="No Data" />
              <p>No data available</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default MainLineChart;
