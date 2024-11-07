import React from "react";
import style from "./Subscribe.module.scss";

const Subscribe = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.content}>
          <div className={style.subTxt}>
            <h3>Subscribe to ADFI Newsletter</h3>
            <p className="mt-4">
              Stay updated with ADFI's quarterly newsletter showcasing the
              latest blogs and interviews, news, project updates and event
              listings related to digital financial inclusion in Africa.
            </p>
          </div>
          <div className={style.subFields}>
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Subscribe;
