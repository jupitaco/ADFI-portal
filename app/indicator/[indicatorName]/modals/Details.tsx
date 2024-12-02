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
            <p>
              The mobile money regulatory index in ADFI evaluates the
              effectiveness of Africa's mobile money regulations, focusing on
              licensing, consumer protection, interoperability, and anti-money
              laundering.
            </p>
            <p>ID: {props?.currentIndicator}</p>
            <p>Source: {props?.currentIndicator}</p>
            <p>License: {props?.currentIndicator}</p>
            <p>Aggregation method: {props?.currentIndicator}</p>
            <p>Development reference: {props?.currentIndicator}</p>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Details;
