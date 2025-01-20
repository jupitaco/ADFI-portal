import React from "react";
import style from "./Modal.module.scss";
import { motion } from "framer-motion";
import Image from "next/image";

import Close from "./close.svg";
import { useLocale, useTranslations } from "next-intl";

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
  // console.log("props..", props);

  const locale = useLocale();
  const t = useTranslations("DetailsModal");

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
              {locale === "en"
                ? props?.indicatorInfo?.long_definition
                : locale === "fr"
                ? props?.indicatorInfo?.french_long_definition
                : props?.indicatorInfo?.portuguese_long_definition}
            </p>
            {/* <p>ID: </p> */}
            {props?.indicatorInfo?.source && (
              <p>
                {t("source")}:{" "}
                {locale === "en"
                  ? props?.indicatorInfo?.source
                  : locale === "fr"
                  ? props?.indicatorInfo?.french_source
                  : props?.indicatorInfo?.portuguese_source}
              </p>
            )}
            {props?.indicatorInfo?.license && (
              <p>
                {t("license")}: {props?.indicatorInfo?.license}
              </p>
            )}
            {props?.indicatorInfo?.regional_aggregrational_me && (
              <p>
                {t("agg")}:{" "}
                {locale === "en"
                  ? props?.indicatorInfo?.regional_aggregrational_me
                  : locale === "fr"
                  ? props?.indicatorInfo?.french_regional_aggregrational_me
                  : props?.indicatorInfo?.portuguese_regional_aggregrational_me}
              </p>
            )}
            {/* <p>Development reference: </p>
            <p>General comments:</p> */}
            {props?.indicatorInfo?.limitations && (
              <p>
                {t("limits")}: {props?.indicatorInfo?.limitations}
              </p>
            )}
            {props?.indicatorInfo?.long_definition && (
              <p>
                {t("longDef")}:{" "}
                {locale === "en"
                  ? props?.indicatorInfo?.long_definition
                  : locale === "fr"
                  ? props?.indicatorInfo?.french_long_definition
                  : props?.indicatorInfo?.portuguese_long_definition}
              </p>
            )}
            {props?.indicatorInfo?.periodicity && (
              <p>
                {t("period")}:{" "}
                {locale === "en"
                  ? props?.indicatorInfo?.periodicity
                  : locale === "fr"
                  ? props?.indicatorInfo?.french_periodicity
                  : props?.indicatorInfo?.portuguese_periodicity}
              </p>
            )}
            {props?.indicatorInfo?.methodology && (
              <p>
                {t("method")}:{" "}
                {locale === "en"
                  ? props?.indicatorInfo?.methodology
                  : locale === "fr"
                  ? props?.indicatorInfo?.french_methodology
                  : props?.indicatorInfo?.portuguese_methodology}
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
