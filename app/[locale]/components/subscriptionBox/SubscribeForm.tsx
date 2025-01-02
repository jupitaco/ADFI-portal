"use client";
import { CircularProgress } from "@mui/material";
import React, { useState } from "react";
import style from "./Subscribe.module.scss";
import { useTranslations } from "next-intl";

const SubscribeForm = ({ status, message, onValidated }: any) => {
  const [email, setEmail] = useState<any>("");
  const [name, setName] = useState<any>("");

  const handleSubmit = (event: any) => {
    event.preventDefault();
    const isFormValidated = onValidated({ EMAIL: email });
    // On success return true
    console.log("success!");
    setName("");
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

  const t = useTranslations("SubscribeWidget");

  return (
    <>
      <form onSubmit={handleSubmit} className={style.subFields}>
        <input
          type="text"
          placeholder={t("name")}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button disabled={status === "sending"}>
          {status === "sending" ? (
            <CircularProgress color="inherit" size="20px" />
          ) : (
            t("btn")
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
          <p className="mt-2"> You have successfully subscribed</p>
        )}
      </div>
    </>
  );
};

export default SubscribeForm;
