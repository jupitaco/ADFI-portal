import React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
//import { cn } from "@/lib/utils";

interface YearRangeSliderProps {
  formattedData: any;
  onYearRangeChange: (data: any) => void;
}

const YearRangeSlider = ({ formattedData, onYearRangeChange }: any) => {
  // Get all available years from the data
  const years = React.useMemo(() => {
    if (!formattedData || formattedData.length === 0) return [];
    const allYears = formattedData
      .flatMap((item: any) => item?.data?.map((d: any) => d.year))
      .filter(
        (year: any, index: number, self: any) => self.indexOf(year) === index
      )
      .sort((a: any, b: any) => a - b);

    return allYears.filter((year: number) => year % 2 === 0);
  }, [formattedData]);

  const [range, setRange] = React.useState<any>([0, 0]);

  React.useEffect(() => {
    if (years.length && range[0] === 0) {
      setRange([years[0], years[years.length - 1]]);
    }
  }, [years]);

  if (!years.length) return null;

  const minYear = years[0];
  const maxYear = years[years.length - 1];
  const step = 2;

  const handleRangeChange = (values: any) => {
    setRange(values);
    // Filter the data to only include points within the selected year range
    const filteredData = formattedData.map((region: any) => ({
      ...region,
      data: region.data
        .filter(
          (point: any) => point.year >= values[0] && point.year <= values[1]
        )
        .sort((a: any, b: any) => a.year - b.year),
    }));
    onYearRangeChange(filteredData);
  };

  return (
    <div className="w-full max-w-4xl  ">
      <div className="relative ">
        {/* <div className="flex justify-between absolute w-full px-6 -top-6">
          {years.map((year: number) => (
            <span key={year} className="text-sm text-gray-500">
              {year}
            </span>
          ))}
        </div> */}

        <div className="flex items-center">
          <div className="flex  items-center">
            <div className="flex items-center text-xs font-normal text-gray-700 ml-10">
              <p>{range[0] + " "}</p> - <p>{" " + range[1]}</p>
            </div>
          </div>
          <SliderPrimitive.Root
            defaultValue={[minYear, maxYear]}
            min={minYear}
            max={maxYear}
            step={step}
            value={range}
            onValueChange={handleRangeChange}
            className="relative flex w-full touch-none select-none items-center h-1 ml-24 mr-12"
          >
            <SliderPrimitive.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
              <SliderPrimitive.Range className="absolute h-full rounded-full bg-green-700" />
            </SliderPrimitive.Track>
            {range.map((_: any, index: number) => (
              <SliderPrimitive.Thumb
                key={index}
                className="block h-4 w-4 rounded-full border  bg-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
              />
            ))}
          </SliderPrimitive.Root>
        </div>
      </div>
    </div>
  );
};

export default YearRangeSlider;
