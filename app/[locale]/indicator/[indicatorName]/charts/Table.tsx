import React from "react";
import style from "../Indicator.module.scss";
import { formatLargeNumber } from "@/app/[locale]/utils/format";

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
  chartData: any;
  locations?: any;
}

const Table = ({ chartData, locations }: MultiregionChartProps) => {
  console.log("chhhh", chartData);
  // const groupedByYear = chartData.reduce((acc: any, region: any) => {
  //   region.data.forEach(({ year, value }: any) => {
  //     if (!acc[year]) acc[year] = [];
  //     acc[year].push(value);
  //   });
  //   return acc;
  // }, {});

  //console.log("groupedByYear >>>", groupedByYear);

  // function transformData(
  //   data: {
  //     region: string;
  //     color: string;
  //     data: { year: number; value: number }[];
  //   }[]
  // ) {
  //   const result: { [key: string]: number[] } = {};
  //   const regions: string[] = [];

  //   // Extract region names in order
  //   data?.forEach((regionData) => regions.push(regionData.region));

  //   // Initialize years from first region's data
  //   data[0]?.data?.forEach((item) => {
  //     result[item.year] = [];
  //   });

  //   // Populate values in original region order
  //   data?.forEach((regionData) => {
  //     regionData?.data.forEach((item) => {
  //       result[item.year].push(item.value);
  //     });
  //   });

  //   return {
  //     data: result,
  //     regions: regions,
  //   };
  // }
  function transformData(
    data: {
      region: string;
      color: string;
      data: { year: number; value: number }[];
    }[]
  ) {
    const result: { [key: string]: (number | string)[] } = {};
    const regions: string[] = [];

    // Extract region names in order
    data.forEach((regionData) => regions.push(regionData.region));

    // Get all unique years from all regions
    const allYears = new Set<number>();
    data.forEach((regionData) => {
      regionData.data.forEach((item) => allYears.add(item.year));
    });

    // Initialize years with empty arrays
    allYears.forEach((year) => {
      result[year] = new Array(data.length).fill("N/A");
    });

    // Populate values in original region order
    data.forEach((regionData, regionIndex) => {
      regionData.data.forEach((item) => {
        // Replace NaN values with "N/A"
        result[item.year][regionIndex] = Number.isNaN(item.value)
          ? "N/A"
          : item.value;
      });
    });

    return {
      data: result,
      regions: regions,
    };
  }
  const trData = chartData && transformData(chartData);
  //console.log("trData >>>", trData);

  return (
    <div id="tableBox" className="bg-white">
      {locations?.length >= 1 ? (
        <div className={style.chartTableMulti}>
          <div className={style.tableTopM}>
            <p>Year</p>
            {trData?.regions.map((location: any, index: any) => (
              <p key={index}>{location?.toUpperCase()}</p>
            ))}
            {/* <p>{locations[0]?.toUpperCase()}</p> */}
          </div>

          {Object.entries(trData?.data).map(([year, values]: any) => (
            <div className={style.tableItemM}>
              <div className={style.chartTableItemM}>
                <p>{year}</p>
              </div>
              {values?.map((value: any, index: any) => (
                <div className={style.chartTableValueM}>
                  <p>
                    {value && !isNaN(value) ? formatLargeNumber(value) : "N/A"}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className={style.chartTable}>
          <div className={style.chartTableTop}>
            <p>Year</p>
            {/* <p>{locations[0]?.toUpperCase()}</p> */}
            <p>Africa</p>
          </div>

          {chartData[0]?.data?.map((item: any, index: any) => (
            <div key={index} className={style.chartTableItemS}>
              <div className={style.chartTableItem}>
                <p>{item?.year}</p>
              </div>
              <div className={style.chartTableValue}>
                <p>{item?.value && formatLargeNumber(item?.value)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Table;
