import React, { useState, useEffect, useRef } from "react";
import { Switch } from "@/components/ui/switch";
import { useResizeObserver } from "../Resize";

interface DataPoint {
  year: number;
  value: number;
}

interface ContinentData {
  continent: string;
  color: string;
  data: DataPoint[];
}

const MultiContinentChart = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { width: containerWidth } = useResizeObserver(containerRef);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [showLabels, setShowLabels] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [data, setData] = useState<ContinentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<{
    continent: string;
    point: DataPoint;
    color: string;
    x: number;
    y: number;
  } | null>(null);

  const getFontSize = () => {
    if (dimensions.width < 480) return "text-xs";
    if (dimensions.width < 768) return "text-sm";
    return "text-base";
  };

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
                { year: 2000, value: 1.2 },
                { year: 2004, value: 2.5 },
                { year: 2008, value: 3.8 },
                { year: 2012, value: 5.0 },
                { year: 2016, value: 6.2 },
                { year: 2020, value: 7.0 },
                { year: 2024, value: 7.5 },
              ],
            },
            // ... other continents
          ]);
        }, 1000);
      });
      setData(response);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Update dimensions when container width changes
  useEffect(() => {
    if (containerWidth) {
      const height = containerWidth * (containerWidth < 768 ? 0.8 : 0.5);
      setDimensions({ width: containerWidth, height });
    }
  }, [containerWidth]);

  // Dynamic margins based on screen size
  // Increased right margin to ensure space for labels
  const margin = {
    top: dimensions.width < 768 ? 20 : 40,
    right: dimensions.width < 768 ? 80 : 140, // Increased right margin
    bottom: dimensions.width < 768 ? 30 : 40,
    left: dimensions.width < 768 ? 40 : 60,
  };

  const innerWidth = Math.max(dimensions.width - margin.left - margin.right, 0);
  const innerHeight = Math.max(
    dimensions.height - margin.top - margin.bottom,
    0
  );

  const generatePathD = (points: DataPoint[]) => {
    return points
      .map(
        (point, i) =>
          `${i === 0 ? "M" : "L"} ${xScale(point.year)} ${yScale(point.value)}`
      )
      .join(" ");
  };

  // Modified scale to leave some padding on the right
  const xScale = (x: number) => {
    const minYear = 2000;
    const maxYear = 2024;
    const paddingFactor = 0.98; // Reduces the used width to 98% of available space
    return ((x - minYear) / (maxYear - minYear)) * (innerWidth * paddingFactor);
  };

  const yScale = (y: number) => {
    const minValue = 1;
    const maxValue = 8;
    const paddingFactor = 0.95; // Reduces the used height to 95% of available space
    return (
      innerHeight -
      ((y - minValue) / (maxValue - minValue)) * (innerHeight * paddingFactor)
    );
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[300px] relative bg-white p-4 md:p-8"
    >
      {/* Chart labels toggle */}
      <div className="absolute right-2 md:right-4 top-2 md:top-0 flex items-center gap-1 md:gap-2">
        <Switch
          checked={showLabels}
          onCheckedChange={setShowLabels}
          //className="bg-emerald-700 h-4 w-8 md:h-6 md:w-12"
        />
        <span className={`text-gray-700 ${getFontSize()}`}>Chart labels</span>
      </div>

      {/* Y-axis label */}
      <div className={`mb-2 md:mb-4 text-gray-600 ${getFontSize()}`}>
        Billionf
      </div>

      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        className="overflow-visible"
        preserveAspectRatio="xMinYMin meet"
      >
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Your existing SVG content... */}

          {/* Continent labels - adjusted positioning */}
          {showLabels &&
            data.map((continent) => (
              <g
                key={continent.continent}
                transform={`translate(${xScale(2024) + 1}, 
                ${yScale(continent.data[continent.data.length - 1].value)})`}
                //className="absolute right-0"
                className="mt-4"
              >
                <rect
                  x={0}
                  y={-12}
                  width={dimensions.width < 768 ? 60 : 80}
                  height={24}
                  fill="white"
                  stroke={continent.color}
                  strokeWidth={1}
                />
                <text
                  x={dimensions.width < 768 ? 30 : 40}
                  y={4}
                  textAnchor="middle"
                  fill={continent.color}
                  className={`${getFontSize()} font-medium`}
                >
                  {continent.continent}
                </text>
              </g>
            ))}
        </g>
      </svg>
    </div>
  );
};

export default MultiContinentChart;
