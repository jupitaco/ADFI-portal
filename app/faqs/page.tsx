import React from "react";
import style from "@/app/Generic.module.scss";
import Image from "next/image";

import heroImg from "./faqs.png";

const Faq = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.hero}>
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtC}>
                <h2>Frequently asked questions</h2>
                <p>
                  These are common and frequently asked questions on the Data
                  Portal. Can’t find what you’re looking for? Reach out to us at{" "}
                  <span>adfi@org</span>
                </p>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={heroImg} alt="Frequently asked questions" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
