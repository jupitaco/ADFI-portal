import React from "react";
import { Slider } from "@/components/ui/slider";

interface YearRangeSliderProps {
  formattedData: Array<{
    region: string;
    color: string;
    data: Array<{ year: number; value: number }>;
  }>;
  onYearRangeChange: (range: [number, number]) => void;
}

const YearRangeSlider: React.FC<YearRangeSliderProps> = ({
  formattedData,
  onYearRangeChange,
}) => {
  const years = React.useMemo(() => {
    const allYears = formattedData
      .flatMap((item) => item.data.map((d) => d.year))
      .filter((year, index, self) => self.indexOf(year) === index)
      .sort((a, b) => a - b);

    // Filter years to show only 4-year intervals
    return allYears.filter((year) => year % 4 === 0);
  }, [formattedData]);

  const minYear = years[0];
  const maxYear = years[years.length - 1];
  const step = 4;

  const [range, setRange] = React.useState<[number, number]>([
    minYear,
    maxYear,
  ]);

  const handleRangeChange = (values: number[]) => {
    setRange(values as [number, number]);
    onYearRangeChange(values as [number, number]);
  };

  return (
    <div className="w-full bg-white rounded-lg p-6 shadow-sm">
      <div className="mb-8 relative">
        <div className="flex justify-between absolute w-full -top-6">
          {years.map((year) => (
            <span key={year} className="text-sm text-gray-500">
              {year}
            </span>
          ))}
        </div>

        <div className="pt-4">
          <Slider
            defaultValue={[minYear, maxYear]}
            min={minYear}
            max={maxYear}
            step={step}
            value={range}
            onValueChange={handleRangeChange}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex items-center justify-center mt-2">
        <div className="text-sm font-medium text-gray-900">
          {range[0]} - {range[1]}
        </div>
      </div>
    </div>
  );
};

export default YearRangeSlider;
