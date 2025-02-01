import React, { forwardRef, useEffect, useState } from "react";
import style from "./Modal.module.scss";
import { motion } from "framer-motion";
import Image from "next/image";

import Close from "./close.svg";
import MultiContinentChart from "./MtSmall";
// import MainBarChart from "../charts/MainBarChart";
// import MapMain from "@/app/[locale]/charts/MapMain";
// import Table from "../charts/Table";

import In from "./in.svg";
import x from "./x.svg";
import Facebook from "./facebook.svg";

import {
  FacebookShareButton,
  TwitterShareButton,
  LinkedinShareButton,
} from "react-share";

import LogoC from "./logo.png";
import { useTranslations } from "next-intl";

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

//const iframe = `<iframe src="https://adfi.vercel.app/share/widget?end=2023&indicators=MobilemoneL&locations=NG-GH&name_desc=false&skipRedirection=true&start=1960&view=chart" width="450" height="300" ></iframe>`;

const Share = (props: any) => {
  const [copy1, setCopy1] = useState(false);
  const [copy2, setCopy2] = useState(false);
  const [iframeCode, setIframeCode] = useState<any>("");

  const g = useTranslations("General");
  const t = useTranslations("ShareModal");
  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      console.log("Text copied to clipboard:", text);

      return true;
    } catch (error) {
      console.error("Failed to copy text to clipboard:", error);

      return false;
    }
  };

  const handleCopy = (copyType: any) => {
    if (copyType === "copy1") {
      copyToClipboard(iframeCode);
      setCopy1(true);
      setTimeout(() => {
        setCopy1(false);
      }, 3000);
    }
    if (copyType === "copy2") {
      copyToClipboard(
        `https://adfi.vercel.app/en/indicator/${
          props?.query
            ? `${props?.param}?locations=${props?.query}`
            : props?.param
        }`
      );
      setCopy2(true);
      setTimeout(() => {
        setCopy1(false);
      }, 3000);
    }
  };

  const generateIframe = () => {
    const baseUrl = "https://adfi.vercel.app/en/indicator"; // Replace with your hosted app URL

    const iframe = props?.query
      ? `<iframe src="${baseUrl}/${props?.param}/embed?locations=${props?.query}" width='100%' height='400' frameBorder='0' scrolling="no" ></iframe>`
      : `<iframe src="${baseUrl}/${props?.param}/embed" width='100%' height='400' frameBorder='0' scrolling="no" ></iframe>`;
    setIframeCode(iframe);
  };
  useEffect(() => {
    generateIframe();
  }, []);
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
          ref={props?.ref}
        >
          <div className={style.top}>
            <h3>{t("title")}</h3>
            <Image onClick={props?.handleClose} src={Close} alt="close" />
          </div>
          <div className={style.shareContent}>
            <div className={style.shareChart}>
              <div className={style.chLogo}>
                <Image src={LogoC} alt="logo" />
              </div>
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
              <p className={style.embedTxt}>{t("embed")}</p>
              <div
                className={style.copy}
                onClick={() => iframeCode && handleCopy("copy1")}
              >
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

                <p className="text-xs">{t("copyCode")}</p>
              </div>
              {copy1 && <div className={style.copied}>{t("copied")}</div>}
            </div>
            <div className={style.embedBx}>{iframeCode}</div>
            <div className={style.shareSocial}>
              <div className="flex cursor-pointer">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2"
                >
                  <g clip-path="url(#clip0_5767_14930)">
                    <path
                      d="M7.69418 5.06802C8.07325 5.249 8.40335 5.51831 8.65675 5.85332C8.91015 6.18833 9.07945 6.57927 9.15043 6.99328C9.22142 7.40729 9.19201 7.8323 9.06468 8.23259C8.93735 8.63288 8.71581 8.99677 8.41868 9.29368L5.79368 11.9187C5.3014 12.411 4.63371 12.6875 3.93752 12.6875C3.24132 12.6875 2.57364 12.411 2.08135 11.9187C1.58906 11.4264 1.3125 10.7587 1.3125 10.0625C1.3125 9.36632 1.58906 8.69864 2.08135 8.20635L3.10627 7.18143M10.8938 6.8186L11.9187 5.79368C12.411 5.3014 12.6875 4.63371 12.6875 3.93752C12.6875 3.24132 12.411 2.57364 11.9187 2.08135C11.4264 1.58906 10.7587 1.3125 10.0625 1.3125C9.36632 1.3125 8.69864 1.58906 8.20635 2.08135L5.58135 4.70635C5.28422 5.00327 5.06269 5.36716 4.93536 5.76745C4.80802 6.16774 4.77862 6.59274 4.8496 7.00675C4.92058 7.42076 5.08989 7.8117 5.34329 8.14671C5.59669 8.48172 5.92678 8.75103 6.30585 8.93202"
                      stroke="#213738"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_5767_14930">
                      <rect width="14" height="14" fill="white" />
                    </clipPath>
                  </defs>
                </svg>

                <p
                  className="text-xs text-pryColor cursor-pointer"
                  onClick={() => handleCopy("copy2")}
                >
                  {t("copyLink")}
                </p>
                {copy2 && <div className={style.copied2}>{t("copied")}</div>}
              </div>
              <div className={style.icons}>
                <LinkedinShareButton
                  url={`https://adfi.vercel.app/en/indicator/${
                    props?.query
                      ? `${props?.param}?locations=${props?.query}`
                      : props?.param
                  }`}
                >
                  <Image src={In} alt="linkedIn" width={20} height={20} />
                </LinkedinShareButton>

                <TwitterShareButton
                  //title={shareTxt}
                  url={`https://adfi.vercel.app/en/indicator/${
                    props?.query
                      ? `${props?.param}?locations=${props?.query}`
                      : props?.param
                  }`}
                >
                  <Image src={x} alt="x" width={20} height={20} />
                </TwitterShareButton>
                <FacebookShareButton
                  //title={shareTxt}
                  url={`https://adfi.vercel.app/en/indicator/${
                    props?.query
                      ? `${props?.param}?locations=${props?.query}`
                      : props?.param
                  }`}
                >
                  <Image src={Facebook} alt="Facebook" width={20} height={20} />
                </FacebookShareButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Share;
