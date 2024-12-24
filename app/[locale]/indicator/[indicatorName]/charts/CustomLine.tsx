import React, { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";

const AfricaTrendChart = () => {
  const [showLabels, setShowLabels] = useState(true);
  const [pathLength, setPathLength] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Chart dimensions
  const width = 1000;
  const height = 500;
  const margin = { top: 40, right: 100, bottom: 40, left: 60 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  // Generate data points
  const data = [
    { year: 2000, value: 1.2 },
    { year: 2004, value: 2.5 },
    { year: 2008, value: 3.8 },
    { year: 2012, value: 5.0 },
    { year: 2014, value: 5.6 }, // Added point for label
    { year: 2016, value: 6.2 },
    { year: 2020, value: 7.0 },
    { year: 2024, value: 7.5 },
  ];

  // Calculate scales
  const xScale = (x: any) => ((x - 2000) / 24) * innerWidth;
  const yScale = (y: any) => innerHeight - ((y - 1) / 7) * innerHeight;

  // Generate path
  const pathD = data
    .map(
      (d, i) => `${i === 0 ? "M" : "L"} ${xScale(d.year)} ${yScale(d.value)}`
    )
    .join(" ");

  useEffect(() => {
    const path = document.querySelector(".trend-line");
    if (path) {
      //const length:any = path?.getTotalLength();
      const length = (path as SVGPathElement).getTotalLength();
      setPathLength(length);
      setTimeout(() => setIsAnimating(false), 2000);
    }
  }, []);

  const yGridLines = Array.from({ length: 8 }, (_, i) => i + 1);
  const xGridLines = [2000, 2004, 2008, 2012, 2016, 2020, 2024];

  return (
    <div className="relative bg-white p-8">
      {/* Chart labels toggle */}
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
          {yGridLines.map((value) => (
            <g key={value}>
              <line
                x1={0}
                y1={yScale(value)}
                x2={innerWidth}
                y2={yScale(value)}
                stroke="#e5e7eb"
                strokeDasharray="2.2"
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

          {/* Trend line with dash-dot pattern */}
          <path
            d={pathD}
            fill="none"
            stroke="#047857"
            strokeWidth="2"
            strokeDasharray="8, 4, 1, 4"
            className="trend-line"
            style={{
              strokeDasharray: pathLength,
              strokeDashoffset: isAnimating ? pathLength : 0,
              transition: "stroke-dashoffset 2s ease-in-out",
            }}
          />
          <path
            d={pathD}
            fill="none"
            stroke="#047857"
            strokeWidth="2"
            strokeDasharray="8, 4, 1, 4"
            //className="trend-line"
            style={{
              marginTop: "82px",
              strokeDasharray: pathLength,
              strokeDashoffset: isAnimating ? pathLength : 0,
              transition: "stroke-dashoffset 2s ease-in-out",
            }}
          />

          {/* Data points for hover */}
          {data.map((d, i) => (
            <g key={i}>
              <circle
                cx={xScale(d.year)}
                cy={yScale(d.value)}
                r="4"
                fill="#047857"
                opacity={d.year === 2014 ? 1 : 0}
              />
              {d.year === 2014 && (
                <g
                  transform={`translate(${xScale(d.year)}, ${
                    yScale(d.value) - 20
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
                    Africa (2014)
                  </text>
                  <text
                    x={0}
                    y={10}
                    textAnchor="middle"
                    className="text-sm font-medium text-emerald-700"
                  >
                    1.8 Billion
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Africa label box */}
          <g transform={`translate(${innerWidth + 10}, ${yScale(7.5)})`}>
            <rect
              x={0}
              y={-15}
              width={60}
              height={30}
              fill="white"
              stroke="#047857"
              strokeWidth="1"
            />
            <text
              x={30}
              y={5}
              textAnchor="middle"
              className="text-sm font-medium text-gray-700"
            >
              AFRICA
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default AfricaTrendChart;
