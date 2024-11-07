"use client";
import React from "react";
import LineOne from "../components/charts/LineChart";
import style from "./Charts.module.scss";
import LineTwo from "../components/charts/LineTwo";

const LineMain = () => {
  return (
    <>
      <div className={style.lineM}>
        <LineOne />
      </div>
      <div className={style.lineeM}>
        <LineTwo />
      </div>
    </>
  );
};

export default LineMain;
