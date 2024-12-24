import React, { useState } from "react";
import style from "./SubModal.module.scss";

import Close from "./Close.svg";
import Image from "next/image";
import { CircularProgress } from "@mui/material";
import Success from "./gif.gif";

import Info from "./info.svg";

const SubForm = ({
  received,
  handleClose,
  status,
  message,
  onValidated,
}: any) => {
  const [isLoading, setIsLoading] = useState();
  const [email, setEmail] = useState<any>("");

  const handleSubmit = (event: any) => {
    event.preventDefault();
    const isFormValidated = onValidated({ EMAIL: email });
    // On success return true
    console.log("success!");

    setEmail("");
    return email && email.indexOf("@") > -1 && isFormValidated;
  };

  const getMessage = (message: any) => {
    if (!message) {
      return null;
    }
    const result = message?.split("-") ?? null;
    if ("0" !== result?.[0]?.trim()) {
      return message;
    }
    const formattedMessage = result?.[1]?.trim() ?? null;
    setEmail("");
    //setErr(formattedMessage)
    return formattedMessage ? formattedMessage : null;
  };
  return (
    <>
      {status !== "success" ? (
        <>
          <div className={style.top}>
            <h3>Stay informed with ADFI</h3>
            <Image onClick={handleClose} src={Close} alt="close" />
          </div>

          <form className={style.contactForm} onSubmit={handleSubmit}>
            <p className={style.startp}>
              Get the latest insights and updates on Africa's digital financial
              inclusion. Stay ahead with data on countries and indicators across
              the continent—delivered directly to your inbox.
            </p>
            <div className={style.fieldSe}>
              <p>
                Email address <span>*</span>
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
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
                <button disabled={isLoading}>
                  {status === "sending" ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : (
                    "Subscribe to our Newsletter"
                  )}
                </button>
              </div>
            </div>
          </form>
        </>
      ) : (
        <>
          <div className={style.topSm}>
            <div className={style.successTop}>
              <Image src={Success} alt="success" />
            </div>
            <h3>Subscribed!</h3>
            <p>
              Thank you for subscribing! You’ll now receive the latest updates
              on Africa's digital financial inclusion directly in your inbox
            </p>

            <button onClick={handleClose}>Continue exploring</button>
            <div className={style.countdown}>
              <Image src={Info} alt="info" />
              <p>This message will close in </p>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SubForm;
