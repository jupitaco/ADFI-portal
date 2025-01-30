import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { formatLargeNumber } from "@/app/[locale]/utils/format";
import { useTranslations } from "next-intl";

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

const MultiregionChart = ({
  chartData,
  isLoading = false,
}: MultiregionChartProps) => {
  const g = useTranslations("General");
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  //const [data, setData] = useState<RegionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<{
    region: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  // const width = 670;
  // const height = 380;
  function isWidthLessThanOrEqual550() {
    return window.innerWidth <= 550;
  }

  const width = isWidthLessThanOrEqual550() ? 420 : 650;
  const height = 360;
  const margin = {
    top: 40,
    right: isWidthLessThanOrEqual550() ? 105 : 120,
    bottom: 40,
    left: isWidthLessThanOrEqual550() ? 45 : 50,
  };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    const fetchData = async () => {
      const response = await new Promise<RegionData[]>((resolve) => {
        setTimeout(() => {
          resolve([
            {
              region: "AFRICA",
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
          ]);
        }, 1000);
      });
      //setData(response);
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
    return (
      <div className="flex items-center justify-center h-96">
        {g("load")}...
      </div>
    );
  }

  const range = maxValue - minValue;
  let step;

  // Choose a step size based on the magnitude of the range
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
  // const yGridLines = [];
  // for (let i = minValue; i <= maxValue; i += step) {
  //   yGridLines.push(i);
  // }
  // const yGridLines = Array.from(
  //   { length: 8 },
  //   (_, i) => minValue + i * ((maxValue - minValue) / 7)
  // );
  // const yGridLines = Array.from({ length: 8 }, (_, i) => {
  //   // Calculate the step size
  //   const step = (maxValue - minValue) / 7;
  //   // Calculate the grid line value and round it to the nearest multiple of step
  //   return Math.round((minValue + i * step) / step) * step;
  // });
  // const yGridLines = Array.from(
  //   { length: step >= 100000000 ? 5 : 8 },
  //   (_, i) => Math.round((minValue + i * step) / step) * step
  // );
  const numValues = 12; // You can adjust this to control how many intervals you want

  const yGridLines = Array.from(
    { length: numValues },
    (_, i) =>
      Math.round((minValue + i * (range / (numValues - 1))) / step) * step
  );
  const xGridLines = Array.from(
    { length: 8 },
    (_, i) => minYear + i * Math.ceil((maxYear - minYear) / 7)
  );

  const calculateLabelPositions = (data: RegionData[]) => {
    const LABEL_HEIGHT = 40;
    const MIN_VERTICAL_GAP = 25; // Minimum gap between labels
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

  const labelPositions = calculateLabelPositions(chartData);

  return (
    <div className="relative ">
      {/* <div className="absolute right-4 top-0 flex items-center gap-2">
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
      </div> */}

      {/* <div className="ml-8 mb-4 text-xs text-gray-600">Value</div> */}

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
                className=" text-gray-600 animate-fadeIn"
                style={{ fontSize: "10px" }}
              >
                {formatLargeNumber(value)}
              </text>
            </g>
          ))}

          {xGridLines.map((year) => (
            <g key={year}>
              <text
                x={xScale(year) / 1.04}
                y={innerHeight + 30}
                textAnchor="middle"
                className=" text-gray-600 animate-fadeIn"
                style={{ fontSize: "10px" }}
              >
                {year}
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

                {/* {showLabels && (
                  <g
                    className="mt-4"
                    transform={`translate(${innerWidth - 10}, ${yScale(
                      region.data[region.data.length - 1].value
                    )})`}
                  >
                    <rect
                      x={0}
                      y={-15}
                      width={50}
                      height={25}
                      fill="white"
                      stroke={region.color}
                      strokeWidth="1"
                    />
                    <text
                      x={25}
                      y={2}
                      textAnchor="middle"
                      fill={region.color}
                      className=" font-medium"
                      style={{ fontSize: "10px" }}
                    >
                      {region.region}
                    </text>
                  </g>
                )} */}

                {showLabels && region?.region && (
                  <g
                    // className={style.label}
                    transform={`translate(${innerWidth - 50}, ${
                      labelPositions[region.region]
                    })`}
                    onMouseEnter={() => {
                      setHoveredPoint({
                        region: region.region,
                        point: region.data[region.data.length - 1],
                        color: region.color,
                        x: xScale(region.data[region.data.length - 1].year),
                        y: yScale(region.data[region.data.length - 1].value),
                      });
                    }}
                    onMouseLeave={() => {
                      setHoveredPoint(null);
                    }}
                  >
                    <rect
                      x={0}
                      y={-15}
                      width={50}
                      height={25}
                      fill="white"
                      stroke={region.color}
                      strokeWidth="1"
                      style={{ transition: "all 0.3s ease" }}
                    />

                    {Math.abs(
                      labelPositions[region.region] -
                        yScale(region.data[region.data.length - 1]?.value || 0)
                    ) > 5 && (
                      <path
                        d={`M -10 0 L -30 ${
                          yScale(
                            region.data[region.data.length - 1]?.value || 0
                          ) - labelPositions[region.region]
                        }`}
                        stroke={region.color}
                        strokeWidth="1"
                        fill="none"
                        strokeDasharray="3,3"
                      />
                    )}

                    <text
                      x={25}
                      y={2} // Changed from y={9} to better center the text vertically
                      textAnchor="middle"
                      fill={region.color}
                      className=" font-medium animate-fadeIn"
                      style={{ fontSize: "10px" }}
                    >
                      {region.region.length > 6
                        ? `${region.region.substring(0, 6)}...`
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
              transform={`translate(${hoveredPoint.x}, ${hoveredPoint.y - 20})`}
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
                className="text-xs font-medium"
                fill={hoveredPoint.color}
              >
                {hoveredPoint.point.value && hoveredPoint?.point?.value > 1e6
                  ? formatLargeNumber(hoveredPoint?.point?.value)
                  : hoveredPoint?.point?.value?.toFixed(1)}
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default MultiregionChart;
