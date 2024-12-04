"use client";
import { CircularProgress } from "@mui/material";
import React, { useState } from "react";
import style from "./Subscribe.module.scss";

const SubscribeForm = ({ status, message, onValidated }: any) => {
  const [email, setEmail] = useState<any>("");

  const inputHandler = (event: any) => {
    setEmail(event.target.value);
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();
    const isFormValidated = onValidated({ EMAIL: email });
    // On success return true
    console.log("success!");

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
      <form onSubmit={handleSubmit} className={style.subFields}>
        <input type="text" placeholder="Name" required />
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={inputHandler}
        />
        <button disabled={status === "sending"}>
          {status === "sending" ? (
            <CircularProgress color="inherit" size="20px" />
          ) : (
            "Subscribe"
          )}
        </button>
      </form>
      <div className="subResponse">
        {status === "error" && (
          <div
            className="subErr"
            dangerouslySetInnerHTML={{ __html: getMessage(message) }}
          ></div>
        )}
        {status === "success" && (
          <p className="mt-2 ">You've been Subscribed !</p>
        )}
      </div>
    </>
  );
};

export default SubscribeForm;
