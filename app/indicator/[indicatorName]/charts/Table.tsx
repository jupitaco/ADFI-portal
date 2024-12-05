import React from "react";
import style from "../Indicator.module.scss";
import { format } from "path";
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
  chartData: RegionData[];
  location?: string;
}

const Table = ({ chartData, location }: MultiregionChartProps) => {
  chartData?.map((regionData: RegionData) => {
    console.log(regionData.data);
  });

  return (
    <>
      <div className={style.chartTable}>
        <div className={style.chartTableTop}>
          <p>Year</p>
          <p>{location?.toUpperCase()}</p>
        </div>

        {chartData?.[0]?.data?.map((item, index) => (
          <div key={index} className={style.chartTableItemS}>
            <div className={style.chartTableItem}>
              <p>{item.year}</p>
            </div>
            <div className={style.chartTableValue}>
              <p>{formatLargeNumber(item?.value)}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Table;
