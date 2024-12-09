import React from "react";
import style from "./Modal.module.scss";
import { motion } from "framer-motion";
import Image from "next/image";

import Close from "./close.svg";
import MultiContinentChart from "./MtSmall";
import MainBarChart from "../charts/MainBarChart";
import MapMain from "@/app/charts/MapMain";
import Table from "../charts/Table";

import Logo from "./logo.png";

const overlayFunc = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.4,
    },
  },
};
const modalFunc = {
  hidden: {
    y: 200,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.2,
      type: "spring",
    },
  },
  exit: {
    //scale: 0,
    y: 200,
    opacity: 0,
    transition: {
      duration: 0.2,
    },
    //opacity: 0,
  },
};

const Share = (props: any) => {
  return (
    <>
      <div className={style.container}>
        <motion.div
          className={style.overlay}
          key="overlay"
          onClick={props?.handleClose}
          variants={overlayFunc}
          initial="hidden"
          animate="visible"
          exit="exit"
        ></motion.div>
        <motion.div
          className={style.modal}
          key="modal"
          variants={modalFunc}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className={style.top}>
            <h3>Share chart as a widget</h3>
            <Image onClick={props?.handleClose} src={Close} alt="close" />
          </div>
          <div className={style.shareContent}>
            <div className={style.shareChart}>
              {/* <Image src={Logo} alt="logo" /> */}
              {props?.currentChart === "line" && props?.chartData && (
                <MultiContinentChart
                  chartData={props?.chartData}
                  isLoading={false}
                />
              )}
              {props?.currentChart === "bar" && props?.chartData && (
                <MainBarChart chartData={props?.chartData} />
              )}
              {props?.currentChart === "map" && <MapMain />}
              {/* {props?.currentChart === "table" && props?.chartData && (
                <Table
                  chartData={props?.chartData}
                  // location={props?.location}
                />
              )} */}
            </div>
          </div>
          <div className={style.shareBox}>
            <div className={style.shareTop}>
              <p>Embed code</p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Share;
