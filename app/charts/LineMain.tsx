"use client";
import React from "react";
import LineOne from "../components/charts/LineChart";
import style from "./Charts.module.scss";
import Example from "../components/charts/Line2";
import BarOne from "../components/charts/BarChart";

const LineMain = () => {
  return (
    <>
      <div className={style.lineM}>
        {/* <LineOne /> */}
        <Example />
      </div>
      {/* <div className={style.lineeM}>
        <BarOne />
      </div>
      <div className={style.lineeM}>
        <LineOne />
      </div> */}
    </>
  );
};

export default LineMain;
