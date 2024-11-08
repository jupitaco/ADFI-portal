import React from "react";
import style from "./PortalHome.module.scss";
import Image from "next/image";

import Chart1 from "./assets/chart1.png";
import Chart2 from "./assets/chart2.png";

const Slider = () => {
  return (
    <div className={style.slider}>
      <Image src={Chart1} alt="chart1" />
    </div>
  );
};

export default Slider;
