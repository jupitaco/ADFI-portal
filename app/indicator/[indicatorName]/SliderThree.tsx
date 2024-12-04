import React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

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
    if (!formattedData || formattedData.length === 0) return [];
    const allYears = formattedData
      .flatMap((item) => item.data.map((d) => d.year))
      .filter((year, index, self) => self.indexOf(year) === index)
      .sort((a, b) => a - b);

    return allYears.filter((year) => year % 2 === 0);
  }, [formattedData]);

  const [range, setRange] = React.useState<[number, number]>([0, 0]);

  React.useEffect(() => {
    if (years.length) {
      setRange([years[0], years[years.length - 1]]);
    }
  }, [years]);

  if (!years.length) return <div>No data available</div>;

  const minYear = years[0];
  const maxYear = years[years.length - 1];
  const step = 2;

  const handleRangeChange = (values: number[]) => {
    setRange(values as [number, number]);
    onYearRangeChange(values as [number, number]);
  };

  return (
    <div className="w-full shadow-sm">
      <div className=" relative">
        <div className="flex justify-between absolute w-full ">
          {years.map((year) => (
            <span key={year} className="text-sm text-gray-500">
              {year}
            </span>
          ))}
        </div>

        <div className="pt-4">
          <SliderPrimitive.Root
            defaultValue={[minYear, maxYear]}
            min={minYear}
            max={maxYear}
            step={step}
            value={range}
            onValueChange={handleRangeChange}
            className={cn(
              "relative flex w-full touch-none select-none items-center",
              "h-5"
            )}
          >
            <SliderPrimitive.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
              <SliderPrimitive.Range className="absolute h-full rounded-full bg-green-600" />
            </SliderPrimitive.Track>
            {range.map((_, index) => (
              <SliderPrimitive.Thumb
                key={index}
                className="block h-4 w-4 rounded-full border border-green-600 bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              />
            ))}
          </SliderPrimitive.Root>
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
