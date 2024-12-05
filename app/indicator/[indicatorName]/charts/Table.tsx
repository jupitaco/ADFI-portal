import React from "react";
import style from "../Indicator.module.scss";
import { formatLargeNumber } from "@/app/utils/format";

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
  // chartData?.map((regionData: RegionData) => {
  //   console.log(regionData.data);
  // });
  //console.log("chhhh", chartData);
  const groupedByYear = chartData.reduce((acc: any, region: any) => {
    region.data.forEach(({ year, value }: any) => {
      if (!acc[year]) acc[year] = [];
      acc[year].push(value);
    });
    return acc;
  }, {});

  return (
    <>
      {locations?.length > 1 ? (
        <div className={style.chartTableMulti}>
          <div className={style.tableTopM}>
            <p>Year</p>
            {locations.map((location: any, index: any) => (
              <p key={index}>{location?.toUpperCase()}</p>
            ))}
            {/* <p>{locations[0]?.toUpperCase()}</p> */}
          </div>

          {/* {Object.entries(groupedByYear).map(([year, values]) => (
              <div key={year}>
                <p>
                  <strong>{year}:</strong>
                </p>
                {values?.map((value: any, index: any) => (
                  <p key={index}>&nbsp;&nbsp;{value}</p>
                ))}
              </div>
            ))} */}

          {/* <div  className={style.tableItemM}>
              <div className={style.chartTableItemM}>
                <p>{item?.year}</p>
              </div>
              
                <div className={style.chartTableValueM}>
                  {/* <p>{item?.value && formatLargeNumber(item?.value)}</p> */}
          {/* <p>{val}</p> */}
          {/* </div> */}

          {/* </div> */}

          {Object.entries(groupedByYear).map(([year, values]: any) => (
            <div className={style.tableItemM}>
              <div className={style.chartTableItemM}>
                <p>{year}</p>
              </div>
              {values?.map((value: any, index: any) => (
                <div className={style.chartTableValueM}>
                  <p>{value && formatLargeNumber(value)}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className={style.chartTable}>
          <div className={style.chartTableTop}>
            <p>Year</p>
            <p>{locations[0]?.toUpperCase()}</p>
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
    </>
  );
};

export default Table;
