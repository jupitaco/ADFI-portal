"use client";
import React, { useState } from "react";
import style from "./Faq.module.scss";

const FaqContent = ({ data }: any) => {
  const [selected, setSelected] = useState(null);

  const toggle = (i: any) => {
    if (selected === i) {
      return setSelected(null);
    }
    setSelected(i);
  };
  return (
    <div className={style.container}>
      <div className={style.content}>
        <div className={style.faqBox}>
          {data.map((item: any, i: any) => (
            <div
              key={item.answer}
              className={style.faqContentBx}
              onClick={() => toggle(i)}
            >
              <div className={style.faqLabel}>
                <p>{item?.question}</p>
                <span>{selected === i ? "-" : "+"}</span>
              </div>
              <div
                className={
                  selected === i
                    ? `${style.faqContent} ${style.show}`
                    : style.faqContent
                }
              >
                <p
                  dangerouslySetInnerHTML={{
                    __html: item.answer,
                  }}
                ></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqContent;
