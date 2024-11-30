import React from "react";
import style from "@/app/Generic.module.scss";
import Image from "next/image";

import heroImg from "./faqs.png";
import FaqContent from "./faqContent";

const Faq = () => {
  return (
    <>
      <div className={style.container}>
        <div className={style.hero}>
          <div className={style.heroContent}>
            <div className={style.heroTxt}>
              <div className={style.heroTxtC}>
                <h2>Frequently asked questions</h2>
                <p>
                  These are common and frequently asked questions on the Data
                  Portal. Can’t find what you’re looking for? Reach out to us at{" "}
                  <span>adfi@org</span>
                </p>
              </div>
            </div>
            <div className={style.heroImg}>
              <Image src={heroImg} alt="Frequently asked questions" />
            </div>
          </div>
        </div>
        <div className={style.content}>
          <div className={style.tabs}>
            <a href="#adfi" className={style.tab}>
              ADFI
            </a>
            <a href="#financial" className={style.tab}>
              Financial inclusion
            </a>
            <div className={style.tab}>ADFI Project Identification</div>
            <div className={style.tab}>Data Portal</div>
          </div>
          <div className={style.faqsContainer}>
            <div className={style.qSection} id="adfi">
              <h3>ADFI</h3>
              <FaqContent data={ADFIData} />
            </div>
            <div className={style.qSection} id="financial">
              <h3>Financial inclusion</h3>
              <FaqContent data={ADFIData} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const ADFIData = [
  {
    question: "How is ADFI structured?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, quos.",
    //`You can find all available group trips here on our website: <a href="https://kaijego.com/grouptrips" target="_blank">kaijego.com/grouptrips</a>. All the details you need about each trip have been included - prices, dates, activities, and more. See a group trip you like? Make the minimum deposit stated to secure your slot, and pay the rest over time up to 2 weeks before the departure date.`,
  },
  {
    question: "What is ADFI's objective?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, quos.",
  },
  {
    question: "What are ADFI’s areas of intervention?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, quos.",
  },
  {
    question: "Is ADFI part of Africa Development Bank?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, quos.",
  },
  {
    question: "What department of the Africa Development Bank manages ADFI?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, quos.",
  },
];

export default Faq;
