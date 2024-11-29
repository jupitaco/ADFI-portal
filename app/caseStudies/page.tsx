import React from "react";
import style from "@/app/Generic.module.scss";
import Image from "next/image";

import heroImg from "./assets/case.png";

const CaseStudies = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.hero}>
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtC}>
                <h2>Case studies & reports</h2>
                <p>
                  All reports, guides, case studies for all country profiles and
                  their authors are found here.
                </p>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={heroImg} alt="Case studies & reports" />
            </div>
          </div>
        </div>
        <div className={style.content}>
          <div className={style.filters}></div>
        </div>
      </div>
    </>
  );
};

export default CaseStudies;
