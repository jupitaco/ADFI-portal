import React, { useState } from "react";
import ReactDOM from "react-dom";
import style from "./ContactUs.module.scss";
import { motion } from "framer-motion";
import Image from "next/image";
import Success from "./gif.gif";

import Close from "./Close.svg";
import Info from "./info.svg";
import { publicRequest } from "@/app/[locale]/utils/requestMethods";
import axios from "axios";
import { CircularProgress } from "@mui/material";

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
const ContactUs = (props: any) => {
  const [received, setReceived] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const emailInfo = {
    recipient: "ayochills@gmail.com",
    subject: "Hello world",
    //message: formatMessageToHTML(message)
    message: `<p>This is a test <p> <p> more testing </p>`,
  };
  const handleSend = async () => {
    try {
      setIsLoading(true);

      const res = await axios.post(
        "http://localhost:8800/sendEmail",
        emailInfo
      );
      console.log("res>", res);
      // toast.success("Email sent", { duration: 1500 });
      // setTimeout(() => {
      //   props?.handleClose();
      // }, 1600);
      setIsLoading(false);
      setReceived(true);
    } catch (err: any) {
      //console.log(err);
      // toast.error(err, { duration: 7000 });
      setIsLoading(false);
    }
  };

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
        <p></p>
        <motion.div
          className={received ? style.modalsm : style.modal}
          key="modal"
          variants={modalFunc}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {!received ? (
            <>
              <div className={style.top}>
                <h3>Contact us</h3>
                <Image onClick={props?.handleClose} src={Close} alt="close" />
              </div>

              <div className={style.contactForm}>
                <div className={style.fieldRow}>
                  <div className={style.field}>
                    <p>
                      First name <span>*</span>
                    </p>
                    <input type="text" />
                  </div>
                  <div className={style.field}>
                    <p>
                      Last name <span>*</span>
                    </p>
                    <input type="text" />
                  </div>
                </div>
                <div className={style.fieldRow}>
                  <div className={style.field}>
                    <p>
                      Email address <span>*</span>
                    </p>
                    <input type="text" />
                  </div>
                  <div className={style.field}>
                    <p>
                      Phone number <span>*</span>
                    </p>
                    <input type="text" />
                  </div>
                </div>
                <div className={style.fieldRow}>
                  <div className={style.field}>
                    <p>Name of organization</p>
                    <input type="text" />
                  </div>
                  <div className={style.field}>
                    <p>Your job title</p>
                    <input type="text" />
                  </div>
                </div>
                <div className={style.fieldSe}>
                  <p>
                    Your message <span>*</span>
                  </p>
                  <textarea
                  //className={style.field}
                  //name="postContent"
                  //value={shareTxt}
                  //onChange={(e) => setShareTxt(e.target.value)}
                  //required
                  />
                </div>
                <div className={style.formBtm}>
                  <div className="flex align-center">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 1C3.245 1 1 3.245 1 6C1 8.755 3.245 11 6 11C8.755 11 11 8.755 11 6C11 3.245 8.755 1 6 1ZM5.625 4C5.625 3.795 5.795 3.625 6 3.625C6.205 3.625 6.375 3.795 6.375 4V6.5C6.375 6.705 6.205 6.875 6 6.875C5.795 6.875 5.625 6.705 5.625 6.5V4ZM6.46 8.19C6.435 8.255 6.4 8.305 6.355 8.355C6.305 8.4 6.25 8.435 6.19 8.46C6.13 8.485 6.065 8.5 6 8.5C5.935 8.5 5.87 8.485 5.81 8.46C5.75 8.435 5.695 8.4 5.645 8.355C5.6 8.305 5.565 8.255 5.54 8.19C5.51432 8.12991 5.50073 8.06535 5.5 8C5.5 7.935 5.515 7.87 5.54 7.81C5.565 7.75 5.6 7.695 5.645 7.645C5.695 7.6 5.75 7.565 5.81 7.54C5.93173 7.48999 6.06827 7.48999 6.19 7.54C6.25 7.565 6.305 7.6 6.355 7.645C6.4 7.695 6.435 7.75 6.46 7.81C6.485 7.87 6.5 7.935 6.5 8C6.5 8.065 6.485 8.13 6.46 8.19Z"
                        fill="#4E4E4E"
                      />
                    </svg>
                    <p className="ml-1 text-xs color-gray font-light">
                      Required information ( <span>*</span> )
                    </p>
                  </div>
                  <div className={style.btmBtn}>
                    <button disabled={isLoading} onClick={handleSend}>
                      {isLoading ? (
                        <CircularProgress color="inherit" size={20} />
                      ) : (
                        "Send message"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={style.topSm}>
                <div className={style.successTop}>
                  <Image src={Success} alt="success" />
                </div>
                <h3>Message received!</h3>
                <p>
                  Thank you for reaching out! Our team will respond within 24
                  hours. In the meantime, keep exploring our website for more
                  data insights
                </p>
                <button>Continue exploring</button>
                <div className={style.countdown}>
                  <Image src={Info} alt="info" />
                  <p>This message will close in </p>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default ContactUs;
