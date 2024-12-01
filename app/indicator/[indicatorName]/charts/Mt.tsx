import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import style from "./Indicator.module.scss";

interface DataPoint {
  year: number;
  value: number;
}

interface ContinentData {
  continent: string;
  color: string;
  data: DataPoint[];
}

const MultiContinentChart = ({ data }: any) => {
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);

  const [loading, setLoading] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<{
    continent: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  // Chart dimensions
  //const width = 1000;
  const width = 1000;
  const height = 500;
  //const margin = { top: 40, right: 120, bottom: 40, left: 60 };
  const margin = { top: 40, right: 120, bottom: 40, left: 60 }; // changed from 120 to 140

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    const fetchData = async () => {
      // Simulated API call
      const response = await new Promise<ContinentData[]>((resolve) => {
        setTimeout(() => {
          resolve([
            {
              continent: "AFRICA",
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
            // {
            //   continent: "ASIA",
            //   color: "#0369a1",
            //   data: [
            //     { year: 2000, value: 2.5 },
            //     { year: 2004, value: 3.8 },
            //     { year: 2008, value: 4.9 },
            //     { year: 2012, value: 5.8 },
            //     { year: 2016, value: 6.5 },
            //     { year: 2020, value: 7.2 },
            //     { year: 2024, value: 8.0 },
            //   ],
            // },
            // {
            //   continent: "EUROPE",
            //   color: "#7c3aed",
            //   data: [
            //     { year: 2000, value: 3.0 },
            //     { year: 2004, value: 3.2 },
            //     { year: 2008, value: 3.5 },
            //     { year: 2012, value: 3.8 },
            //     { year: 2016, value: 4.0 },
            //     { year: 2020, value: 4.2 },
            //     { year: 2024, value: 4.5 },
            //   ],
            // },
          ]);
        }, 1000);
      });
      //setData(response);
      console.log("response", response);

      setLoading(false);
    };

    fetchData();
  }, []);

  // Animation reset when data changes
  useEffect(() => {
    if (data.length > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [data]);

  const allYears = data?.data?.flatMap((d: any) =>
    d?.data.map((point: any) => point?.year)
  );
  const allValues = data?.data?.flatMap((d: any) =>
    d?.data.map((point: any) => point?.value)
  );
  const minYear = Math?.min(...allYears);
  const maxYear = Math?.max(...allYears);
  const minValue = Math?.min(...allValues);
  const maxValue = Math?.max(...allValues);

  //   const xScale = (x: number) =>
  //     ((x - minYear) / (maxYear - minYear)) * innerWidth;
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
        Loading chart data...
      </div>
    );
  }

  const yGridLines = Array.from(
    { length: 8 },
    (_, i) => minValue + i * ((maxValue - minValue) / 7)
  );
  const xGridLines = Array.from({ length: 8 }, (_, i) => minYear + i * 2);

  return (
    <div className="relative bg-white ">
      <div
        className="absolute right-4 top-0 flex items-center gap-2"
        //className={style.chartTop}
      >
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

      <div className="ml-8 mb-4 text-xs text-#525252">Billion</div>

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
                className="text-xs text-#525252  animate-fadeIn"
              >
                {value.toFixed(1)}
              </text>
            </g>
          ))}

          {xGridLines.map((year) => (
            <g key={year}>
              <text
                x={xScale(year)}
                y={innerHeight + 30}
                textAnchor="middle"
                className=" text-xs  text-{#525252}  animate-fadeIn"
                // style={{
                //   marginTop: "2em",
                //   backgroundColor: "pink",
                //   color: "red",
                // }}
              >
                {year}
              </text>
            </g>
          ))}

          {/* Trend lines */}
          {data.map((continent: any, i: any) => {
            const pathLength = 1000; // Approximate path length for animation
            return (
              <g key={continent.continent}>
                <path
                  d={generatePathD(continent.data)}
                  fill="none"
                  stroke={continent.color}
                  strokeWidth="2"
                  strokeDasharray="8, 4, 1, 4"
                  style={{
                    strokeDasharray: isAnimating ? pathLength : "8, 4, 1, 4",
                    strokeDashoffset: isAnimating ? pathLength : 0,
                    transition: "stroke-dashoffset 2s ease-in-out",
                  }}
                />

                {/* Continent label boxes */}
                {showLabels && (
                  <g
                    //className="absolute right-0"
                    className="mt-4"
                    transform={`translate(${innerWidth - 100}, ${yScale(
                      continent.data[continent.data.length - 1].value
                    )})`}
                  >
                    <rect
                      x={0}
                      y={-15}
                      width={80}
                      height={30}
                      fill="white"
                      stroke={continent.color}
                      strokeWidth="1"
                    />
                    <text
                      x={40}
                      y={5}
                      textAnchor="middle"
                      fill={continent.color}
                      className="text-sm font-medium"
                    >
                      {continent.continent}
                    </text>
                  </g>
                )}

                {/* Hover points */}
                {continent.data.map((point: any) => (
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
                        continent: continent.continent,
                        point,
                        color: continent.color,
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
              className="z-10 relative"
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
                {hoveredPoint.continent} ({hoveredPoint.point.year})
              </text>
              <text
                x={0}
                y={1}
                textAnchor="middle"
                className="text-sm font-medium"
                fill={hoveredPoint.color}
              >
                {hoveredPoint.point.value.toFixed(1)} Billion
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default MultiContinentChart;
