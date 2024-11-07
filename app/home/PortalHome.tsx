"use client";
import React, { useState } from "react";

import MapOne from "../components/charts/MapOne";
import style from "./PortalHome.module.scss";
import Header from "../components/header/Header";

const PortalHome = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.content}></div>
      </div>
    </>
  );
};

export default PortalHome;
