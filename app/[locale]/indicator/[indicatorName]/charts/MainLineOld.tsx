import React, { useState, useEffect, useRef } from "react";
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
}

const MainLineChart = ({ chartData, isLoading }: MultiregionChartProps) => {
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [filteredData, setFilteredData] = useState<RegionData[]>(chartData);
  //const [xGridLines, setXGridLines] = useState<any>();
  const [numValues, setNumValues] = useState(12);

  // const labelRef = useRef<SVGGElement | null>(null);

  // useEffect(() => {
  //   if (showLabels && labelRef.current) {
  //     // Adjust label position if needed (e.g., collision detection)
  //     adjustLabelPosition(labelRef.current);
  //   }
  // }, [showLabels]);

  const labelRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    if (showLabels) {
      adjustLabelPositions();
    }
  }, [showLabels]);

  // Function to adjust label positions to avoid overlaps
  const adjustLabelPositions = () => {
    const labels = labelRefs.current.filter(
      (ref) => ref !== null
    ) as SVGGElement[];

    for (let i = 0; i < labels.length; i++) {
      for (let j = i + 1; j < labels.length; j++) {
        const rect1 = labels[i].getBoundingClientRect();
        const rect2 = labels[j].getBoundingClientRect();

        if (checkOverlap(rect1, rect2)) {
          // Adjust the position of labels[j] to avoid overlap

          labels[j].setAttribute(
            "transform",
            `translate(${innerWidth - 250}, ${rect2.y + rect2.height})`
          );
        }
      }
    }
  };

  const checkCollision = (rect1: DOMRect, rect2: DOMRect): boolean => {
    return !(
      rect1.right < rect2.left ||
      rect1.left > rect2.right ||
      rect1.bottom < rect2.top ||
      rect1.top > rect2.bottom
    );
  };
  const checkOverlap = (rect1: DOMRect, rect2: DOMRect): boolean => {
    return !(
      rect1.right < rect2.left ||
      rect1.left > rect2.right ||
      rect1.bottom < rect2.top ||
      rect1.top > rect2.bottom
    );
  };

  // const adjustLabelPosition = (label: SVGGElement) => {
  //   const labelRect = label.getBoundingClientRect();

  //   // Get all other labels on the chart (assuming they have the same class)
  //   const allLabels = Array.from(
  //     document.querySelectorAll(`.${style.label}`)
  //   ) as SVGGElement[];

  //   // Check for collisions with other labels
  //   for (const otherLabel of allLabels) {
  //     if (otherLabel === label) continue; // Skip the current label

  //     const otherLabelRect = otherLabel.getBoundingClientRect();

  //     if (checkCollision(labelRect, otherLabelRect)) {
  //       // Collision detected! Adjust the position of the current label
  //       const newX = otherLabelRect.right + 100; // Move 100px to the right of the colliding label

  //       // Update the transform attribute of the current label
  //       label.setAttribute(
  //         "transform",
  //         `translate(${newX}, ${yScale(region!.data[region!.data.length - 1].value)})`
  //       );

  //       // Exit the loop after adjusting the position
  //       break;
  //     }
  //   }
  // };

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

  // Fixed data processing
  const allYears = filteredData.flatMap((d) =>
    d.data.map((point) => point.year)
  );
  const allValues = filteredData.flatMap((d) =>
    d.data.map((point) => point.value)
  );

  // console.log("all values", allValues);

  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);

  // const minValue = Math.min(...allValues);
  // const maxValue = Math.max(...allValues);

  const minValue = Math.floor(Math.min(...allValues) / 10) * 10;
  const maxValue = Math.ceil(Math.max(...allValues) / 10) * 10;

  const range = maxValue - minValue;

  const width = 1000;
  const height = 500;
  const margin =
    range > 1000 && range < 5000
      ? { top: 90, right: 130, bottom: 60, left: 70 }
      : { top: 30, right: 120, bottom: 40, left: 70 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  // let step, minValue, maxValue;

  const xScale = (x: number) => {
    const paddingFactor = 0.98;
    return ((x - minYear) / (maxYear - minYear)) * (innerWidth * paddingFactor);
  };

  // const yScale = (y: number) =>
  //   innerHeight - ((y - minValue) / (maxValue - minValue)) * innerHeight;
  // innerHeight = 400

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

  //console.log("genphd", generatePathD);

  if (loading) {
    return <div className={style.loader}>Loading chart data...</div>;
  }

  // Calculate the step size for the grid based on a meaningful range

  let step;

  // Choose a step size based on the magnitude of the range -- tens
  // if (range < 100) {
  //   step = 10; // Step in tens
  // } else if (range < 1000) {
  //   step = 100; // Step in hundreds
  // } else if (range < 10000) {
  //   step = 1000; // Step in thousands
  // } else if (range < 100000) {
  //   step = 10000; // Step in tens of thousands
  // } else if (range < 1000000) {
  //   step = 100000; // Step in hundreds of thousands
  // } else if (range < 10000000) {
  //   step = 1000000; // Step in millions
  // } else if (range < 100000000) {
  //   step = 10000000; // Step in tens of millions
  // } else if (range < 1000000000) {
  //   step = 100000000; // Step in hundreds of millions
  // } else {
  //   step = 1000000000; // Step in billions
  // }
  // Choose a step size based on the magnitude of the range -- fives
  if (range < 100) {
    //100
    step = 5; // Step in tens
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

  //console.log("currentRage ? > ", Math.ceil(range / step));

  //const numValues = 12; // You can adjust this to control how many intervals you want

  useEffect(() => {
    //setNumValues(Math.ceil(range / step));
    if (range < 100) {
      //setNumValues(Math.ceil(range / step));
      setNumValues(16);
    } else {
      setNumValues(12);
    }
  }, []);

  const yGridLines = Array.from(
    { length: numValues },
    (_, i) =>
      Math.round((minValue + i * (range / (numValues - 1))) / step) * step
  );

  const xGridLines = Array.from(
    { length: 12 }, // Use 7 to revert
    (_, i) => minYear + i * Math.ceil((maxYear - minYear) / 10) // USE 7 or 8 to revert
  );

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

  // const x = innerWidth - 100;
  // const y = yScale(region.data[region.data.length - 1]?.value);

  // Define size for <g>
  const gWidth = 80;
  const gHeight = 30;

  // Check and adjust for overlap
  // const adjustedX = checkAndAdjustOverlap({

  //   y,
  //   width: gWidth,
  //   height: gHeight,
  // });

  //chartData[0]?.data?.length < 1 && console.log("chart data", chartData);

  const t = useTranslations("SingleIndicator");
  return (
    <>
      {chartData[0]?.data?.length > 0 ? (
        <>
          <div id="shareChartBox" className={style.chartContainer}>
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
                  {t("labels")}
                </span>
              </div>

              <div className="ml-8 mb-7 text-xs text-gray-600">
                {t("value")}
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
                        <g
                          key={i}
                          style={{ border: "1px solid red", marginTop: "50px" }}
                        >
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

                    {xGridLines.map((year: any) => (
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
                    {filteredData.map((region, index) => {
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
                              ref={(el) => {
                                if (el !== null) {
                                  labelRefs.current[index] = el;
                                }
                              }}
                              //ref={(el) => (labelRefs.current[index] = el)}
                              className={style.label}
                              transform={`translate(${
                                innerWidth - 50
                              }, ${yScale(
                                region?.data[region?.data?.length - 1]?.value
                              )})`}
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
                                y={-10}
                                width={80} // You can make this dynamic if needed
                                height={30} // You can make this dynamic if needed
                                fill="white"
                                stroke={region.color}
                                strokeWidth="1"
                                style={{
                                  transition: "all 0.3s ease",
                                }} // Optional: adds a smooth transition for resizing
                              />
                              <text
                                x={30}
                                y={9}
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
    </>
  );
};

export default MainLineChart;
