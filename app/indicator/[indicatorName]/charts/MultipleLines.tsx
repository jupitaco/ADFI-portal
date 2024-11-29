import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";

interface ContinentData {
  continent: string;
  color: string;
  data: { year: number; value: number }[];
}

const MultiContinentChart = () => {
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [data, setData] = useState<ContinentData[]>([]);
  const [loading, setLoading] = useState(true);

  // Chart dimensions
  const width = 1000;
  const height = 500;
  const margin = { top: 40, right: 120, bottom: 40, left: 60 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  useEffect(() => {
    // Simulated API call - replace with your actual fetch
    const fetchData = async () => {
      try {
        // Simulated data - replace with your API endpoint
        const response = await new Promise<ContinentData[]>((resolve) => {
          setTimeout(() => {
            resolve([
              {
                continent: "AFRICA",
                color: "#047857",
                data: [
                  { year: 2000, value: 1.2 },
                  { year: 2004, value: 2.5 },
                  { year: 2008, value: 3.8 },
                  { year: 2012, value: 5.0 },
                  { year: 2016, value: 6.2 },
                  { year: 2020, value: 7.0 },
                  { year: 2024, value: 7.5 },
                ],
              },
              //   {
              //     continent: "ASIA",
              //     color: "#0369a1",
              //     data: [
              //       { year: 2000, value: 2.5 },
              //       { year: 2004, value: 3.8 },
              //       { year: 2008, value: 4.9 },
              //       { year: 2012, value: 5.8 },
              //       { year: 2016, value: 6.5 },
              //       { year: 2020, value: 7.2 },
              //       { year: 2024, value: 8.0 },
              //     ],
              //   },
              //   {
              //     continent: "EUROPE",
              //     color: "#7c3aed",
              //     data: [
              //       { year: 2000, value: 3.0 },
              //       { year: 2004, value: 3.2 },
              //       { year: 2008, value: 3.5 },
              //       { year: 2012, value: 3.8 },
              //       { year: 2016, value: 4.0 },
              //       { year: 2020, value: 4.2 },
              //       { year: 2024, value: 4.5 },
              //     ],
              //   },
            ]);
          }, 1000);
        });
        setData(response);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate scales based on all data points
  const allYears = data.flatMap((d) => d.data.map((point) => point.year));
  const allValues = data.flatMap((d) => d.data.map((point) => point.value));
  const minYear = Math.min(...allYears);
  const maxYear = Math.max(...allYears);
  const minValue = Math.min(...allValues);
  const maxValue = Math.max(...allValues);

  const xScale = (x: number) =>
    ((x - minYear) / (maxYear - minYear)) * innerWidth;
  const yScale = (y: number) =>
    innerHeight - ((y - minValue) / (maxValue - minValue)) * innerHeight;

  // Generate path for each continent
  const generatePathD = (points: { year: number; value: number }[]) => {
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
  const xGridLines = Array.from({ length: 7 }, (_, i) => minYear + i * 4);

  return (
    <div className="relative bg-white p-8">
      <div className="absolute right-4 top-0 flex items-center gap-2">
        <Switch
          checked={showLabels}
          onCheckedChange={setShowLabels}
          className="bg-emerald-700"
        />
        <span className="text-gray-700">Chart labels</span>
      </div>

      <div className="mb-4 text-gray-600">Billion</div>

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
              {showLabels && (
                <text
                  x={-10}
                  y={yScale(value)}
                  textAnchor="end"
                  alignmentBaseline="middle"
                  className="text-sm text-gray-600"
                >
                  {value.toFixed(1)}
                </text>
              )}
            </g>
          ))}

          {xGridLines.map((year) => (
            <g key={year}>
              <text
                x={xScale(year)}
                y={innerHeight + 20}
                textAnchor="middle"
                className="text-sm text-gray-600"
              >
                {year}
              </text>
            </g>
          ))}

          {/* Trend lines for each continent */}
          {data.map((continent, i) => (
            <g key={continent.continent}>
              <path
                d={generatePathD(continent.data)}
                fill="none"
                stroke={continent.color}
                strokeWidth="2"
                strokeDasharray="8, 4, 1, 4"
                className={`trend-line-${i}`}
                style={{
                  transition: "stroke-dashoffset 2s ease-in-out",
                }}
              />

              {/* Continent label boxes */}
              <g
                transform={`translate(${innerWidth + 10}, ${yScale(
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

              {/* Data points and labels */}
              {continent.data.map((point, j) => (
                <g key={j}>
                  <circle
                    cx={xScale(point.year)}
                    cy={yScale(point.value)}
                    r="4"
                    fill={continent.color}
                    opacity={point.year === 2014 ? 1 : 0}
                  />
                  {point.year === 2014 && (
                    <g
                      transform={`translate(${xScale(point.year)}, ${
                        yScale(point.value) - 20
                      })`}
                    >
                      <rect
                        x={-50}
                        y={-25}
                        width={100}
                        height={40}
                        fill="white"
                        stroke="#e5e7eb"
                        strokeWidth="1"
                        rx="4"
                      />
                      <text
                        x={0}
                        y={-10}
                        textAnchor="middle"
                        className="text-sm text-gray-600"
                      >
                        {continent.continent} (2014)
                      </text>
                      <text
                        x={0}
                        y={10}
                        textAnchor="middle"
                        className="text-sm font-medium"
                        fill={continent.color}
                      >
                        {point.value.toFixed(1)} Billion
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default MultiContinentChart;
