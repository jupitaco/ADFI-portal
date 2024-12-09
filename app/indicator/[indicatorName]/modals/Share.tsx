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
              <p
                style={{
                  textAlign: "center",
                  fontSize: ".85rem",
                  color: "#367347",
                  fontWeight: "500",
                }}
              >
                {props?.currentIndicator}
              </p>
              {props?.currentChart === "line" && props?.chartData && (
                <MultiContinentChart
                  chartData={props?.chartData}
                  isLoading={false}
                />
              )}
              {/* {props?.currentChart === "bar" && props?.chartData && (
                <MainBarChart chartData={props?.chartData} />
              )}
              {props?.currentChart === "map" && <MapMain />} */}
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
              <p className={style.embedTxt}>Embed code</p>
              <div className={style.copy}>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M11.0002 9.02402V11.7015C11.0002 13.9328 10.1077 14.8253 7.87645 14.8253H5.19895C2.9677 14.8253 2.0752 13.9328 2.0752 11.7015V9.02402C2.0752 6.79277 2.9677 5.90027 5.19895 5.90027H7.87645C10.1077 5.90027 11.0002 6.79277 11.0002 9.02402Z"
                    stroke="#367347"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M14.8253 5.19895V7.87645C14.8253 10.1077 13.9328 11.0002 11.7015 11.0002H11.0003V9.02395C11.0003 6.7927 10.1078 5.9002 7.87652 5.9002H5.90027V5.19895C5.90027 2.9677 6.79277 2.0752 9.02402 2.0752H11.7015C13.9328 2.0752 14.8253 2.9677 14.8253 5.19895Z"
                    stroke="#367347"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>

                <p>Copy code</p>
              </div>
            </div>
            <div className={style.embedBx}>
              {`<iframe
                src="https://adfi.org/share/widget?end=2023&indicators=MobilemoneL&locations=NG-GH&name_desc=false&skipRedirection=true&start=1960&view=chart"
                width="450"
                height="300"
              ></iframe>`}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Share;
