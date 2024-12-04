import * as React from "react";
import { Slider } from "@/components/ui/slider";

interface YearSliderProps {
  formattedData: Array<{
    region: string;
    color: string;
    data: Array<{ year: number; value: number }>;
  }>;
  onYearRangeChange: (range: [number, number]) => void;
}

const YearRangeSlider = ({
  formattedData,
  onYearRangeChange,
}: YearSliderProps) => {
  // Get all unique years from formatted data
  const years = React.useMemo(() => {
    const allYears = formattedData
      .flatMap((item) => item.data.map((d) => d.year))
      .filter((year, index, self) => self.indexOf(year) === index)
      .sort((a, b) => a - b);

    return allYears;
  }, [formattedData]);

  const minYear = years[0];
  const maxYear = years[years.length - 1];

  // Step size in years
  const step = 4; // For 4-year intervals like in the example

  const [range, setRange] = React.useState([minYear, maxYear]);

  const handleRangeChange = (values: number[]) => {
    setRange(values as [number, number]);
    onYearRangeChange(values as [number, number]);
  };

  return (
    <div className="w-full px-6 py-4">
      <div className="space-y-4">
        <div className="flex justify-between text-sm text-gray-500">
          {years.map((year) => (
            <div key={year}>{year}</div>
          ))}
        </div>
        <Slider
          defaultValue={[minYear, maxYear]}
          min={minYear}
          max={maxYear}
          step={step}
          value={range}
          onValueChange={handleRangeChange}
          className="w-full"
        />
        <div className="text-sm text-gray-500">
          {range[0]} - {range[1]}
        </div>
      </div>
    </div>
  );
};

export default YearRangeSlider;
