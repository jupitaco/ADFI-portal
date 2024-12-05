import React from "react";
import style from "./Modal.module.scss";
import { motion } from "framer-motion";
import Image from "next/image";

import Close from "./close.svg";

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
const Details = (props: any) => {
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
            <h3>{props?.currentIndicator}</h3>
            <Image onClick={props?.handleClose} src={Close} alt="close" />
          </div>
          <div className={style.detailsContent}>
            <p>{props?.indicatorInfo?.field_long_definition}</p>
            {/* <p>ID: </p> */}
            {props?.indicatorInfo?.field_dir_source && (
              <p>Source: {props?.indicatorInfo?.field_dir_source}</p>
            )}
            {props?.indicatorInfo?.field_license && (
              <p>License: {props?.indicatorInfo?.field_license}</p>
            )}
            {props?.indicatorInfo?.field_regional_aggregrational_me && (
              <p>
                Aggregation method:{" "}
                {props?.indicatorInfo?.field_regional_aggregrational_me}
              </p>
            )}
            {/* <p>Development reference: </p>
            <p>General comments:</p> */}
            {props?.indicatorInfo?.field_limitations && (
              <p>
                Limitations and expectations:{" "}
                {props?.indicatorInfo?.field_limitations}
              </p>
            )}
            {props?.indicatorInfo?.field_long_definition && (
              <p>
                Long definition: {props?.indicatorInfo?.field_long_definition}
              </p>
            )}
            {props?.indicatorInfo?.field_periodicity && (
              <p>Periodicity: {props?.indicatorInfo?.field_periodicity}</p>
            )}
            {props?.indicatorInfo?.field_methodology && (
              <p>
                Statistical concept and methodology:{" "}
                {props?.indicatorInfo?.field_methodology}
              </p>
            )}
            {/* <p>Topic</p> */}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Details;
