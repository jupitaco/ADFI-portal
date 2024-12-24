import React from "react";
import style from "@/app/[locale]/Generic.module.scss";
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
            <a href="#project" className={style.tab}>
              ADFI Project Identification
            </a>
            <a href="#portal" className={style.tab}>
              Data Portal
            </a>
          </div>
          <div className={style.faqsContainer}>
            <div className={style.qSection} id="adfi">
              <h3>ADFI</h3>
              <FaqContent data={ADFIData} />
            </div>
            <div className={style.qSection} id="financial">
              <h3>Financial inclusion</h3>
              <FaqContent data={InclusionData} />
            </div>
            <div className={style.qSection} id="project">
              <h3>ADFI Project Identification</h3>
              <FaqContent data={ProjectData} />
            </div>
            <div className={style.qSection} id="portal">
              <h3>Data Portal</h3>
              <FaqContent data={PortalData} />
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
      "ADFI is structured as a blended ﬁnance facility composed of a multi-donor special fund with a target envelope of USD 100 million and resourced with grant money from partners and debt funding of up to USD 300 million from the ordinary capital resources of the African Development Bank.",
    //`You can find all available group trips here on our website: <a href="https://kaijego.com/grouptrips" target="_blank">kaijego.com/grouptrips</a>. All the details you need about each trip have been included - prices, dates, activities, and more. See a group trip you like? Make the minimum deposit stated to secure your slot, and pay the rest over time up to 2 weeks before the departure date.`,
  },
  {
    question: "What is ADFI's objective?",
    answer:
      "ADFI’s objective is to address the systemic barriers to DFS growth and uptake by making strategic and catalytic investments in the DFS ecosystem throughout Africa. Its overarching objective is to ensure 332 million more Africans, of which 60% are women, have access to the formal economy by 2030.",
  },
  {
    question: "What are ADFI’s areas of intervention?",
    answer: `ADFI will intervene along the following four key pillars in order to scale innovative digital ﬁnancial inclusion and increased integration throughout the continent. Gender is a cross-cutting theme across all four pillars. <br/>
      <ul>
        <li>Pillar I. Digital Infrastructure including payment systems upgrade, development and interoperability and digital identiﬁcation</li>
        <li>Pillar II. Policy and Regulation including diagnostics, feasibility studies, strategy development and enhancement, regulatory reform and harmonisation</li>
        <li>Pillar III. Digital Products and Innovation (e.g. digitisation of government payments, digital microproducts e.g. insurance, savings, credit, pension)</li>
        <li>Pillar IV. Capacity Building for key DFS stakeholders</li>
      </ul>`,
  },
  {
    question: "Is ADFI part of Africa Development Bank?",
    answer:
      "Yes, ADFI is an initiative of the African Development Bank in partnership with its donors and is housed and managed by the Bank. In a bid to meet its objectives ADFI will also leverage the Bank’s administrative and personnel resources across the continent.",
  },
  {
    question: "What department of the Africa Development Bank manages ADFI?",
    answer:
      "ADFI is managed by the Financial Sector Department (PIFD) of the African Development Bank that is headquartered at the Bank’s ofﬁces in Abidjan, Côte d’Ivoire.",
  },
];

const InclusionData = [
  {
    question: "What is financial inclusion?",
    answer:
      "Financial inclusion is the delivery of useful affordable ﬁnancial products and services that meet the needs of low-income individuals (i.e. transactions, payments, savings, credit and insurance) in a responsible and sustainable way.",
  },
  {
    question: "What is digital financial inclusion?",
    answer:
      "Digital ﬁnancial inclusion is digital access to and use of formal ﬁnancial services by excluded and underserved populations.",
  },
  {
    question: "What is the status of financial inclusion in africa?",
    answer:
      "Although signiﬁcant progress has been made in Africa, approximately 57% of the adult population have no access to a formal account, be it mobile money or a traditional bank account. Africa is the world leader in adoption of mobile money with 20% of the continent’s adult population having access to a mobile money account compared to the world average of 4.4% (Global Findex 2017).",
  },
  {
    question:
      "How will digital financial inclusion contribute to Africa's development?",
    answer: `Digital ﬁnancial inclusion is a catalyst for equitable development and inclusive economic growth. Its beneﬁts include:
      <ul>
        <li>Increased investment as individuals and businesses are brought into the formal ﬁnancial system</li>
        <li>Large efﬁciency gains in the shift from cash to digital payments and from paper to electronic record keeping.</li>
        <li>Productivity gains for governments by reducing leakages in their spending and tax collection.</li> 
        <li>Digital payments have the potential to unlock new business models in ﬁnance and beyond including e-commerce and on demand services.</li>
        <li>Improved quality of human capital and economy as more women gain access to ﬁnancial accounts.</li>
        </ul>
      `,
  },
];

const ProjectData = [{}];

const PortalData = [{}];

export default Faq;
