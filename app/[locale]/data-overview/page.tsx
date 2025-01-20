"use client";
import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./overview.module.scss";
//import Link from "next/link";
import AccordionComponent from "@/components/ui/AccordionComponent";
//import { dataToLookFor, sourceDBData } from "@/lib/constants";
import Map from "./Map";
import PageTabBtns from "../components/PageTabBtns";
import ShowScroll from "../components/ShowScroll";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "../utils/requestMethods";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";

import style from "../Generic.module.scss";
import { useLocale, useTranslations } from "next-intl";
import { IndexCal } from "@/public/svgs/Exportsvgs";
import formulaImg from "@/public/images/formula.png";

const tabData = [
  {
    id: "#digital",
    title: "The Challenges of Digital Financial Inclusion Data in Africa",
  },
  { id: "#data", title: "Data: What to Look For" },
  { id: "#Source-Databases", title: "Source Databases" },
];

export default function page() {
  const [pageData, setPageData] = useState<any>(null);
  const g = useTranslations("General");
  const t = useTranslations("DataOverview");
  const locale = useLocale();

  const endpoint = `jsonapi/node/data_overview_page_english`;
  const pageQuery = useQuery({
    queryKey: ["dataOverviewPage", locale],
    queryFn: async () =>
      await publicRequest.get(endpoint).then((res: any) => {
        return res.data;
      }),
  });
  console.log("pageQuery", pageQuery?.data?.data);

  function setPageDataByLocale(data: any) {
    // Find the correct data based on locale
    const pageFetch = data?.find((item: any) => {
      switch (locale) {
        case "fr":
          return item.attributes.title === "Data overview page french";
        case "pt":
          return item.attributes.title === "Data overview page portuguese";
        case "en":
          return item.attributes.title === "Data overview page english";
        default:
          return item.attributes.title === "Data overview page english"; // Fallback to default About Page
      }
    });

    // Set the state if we found matching data
    if (pageFetch) {
      setPageData(pageFetch.attributes);
    }
  }

  useEffect(() => {
    setPageDataByLocale(pageQuery?.data?.data);
  }, [locale, pageQuery?.data?.data]);

  const dataToLookFor: any = [
    {
      id: 1,
      question: t("ind"),
      answer: (
        <div
          className={styles.bMap}
          dangerouslySetInnerHTML={{
            __html: pageData?.field_indices[0].value,
          }}
        ></div>
      ),
    },
    {
      id: 2,
      question: t("surv"),
      answer: (
        <div
          className={styles.bMap}
          dangerouslySetInnerHTML={{
            __html: pageData?.field_survey_data[0].value,
          }}
        ></div>
      ),
    },
    {
      id: 3,
      question: t("Admin"),
      answer: (
        <div
          className={styles.bMap}
          dangerouslySetInnerHTML={{
            __html: pageData?.field_administrative_data.value,
          }}
        ></div>
      ),
    },
  ];

  const sourceDBData: any = [
    {
      id: 1,
      question: "The World Bank, Global Findex Database",
      answer: (
        <>
          <figure className="faqFigure my-5 mb-20">
            <Image src={allImages.datafaq1} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_global_findex_db.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 2,
      question: "GSMA, Mobile connectivity index",
      answer: (
        <>
          <figure className="faqFigure  my-5">
            <Image src={allImages.datafaq2} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_gsma.value,
            }}
          ></div>
          <div className={`${style.mtRm} mb-2 `}>
            <IndexCal />
          </div>
        </>
      ),
    },
    {
      id: 31,
      question:
        "Africanenda, State of Inclusive Instant Payment Systems Report",
      answer: (
        <>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_africanenda.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 32,
      question: "FSD Network, Finscope Survey",
      answer: (
        <>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_fsd.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 3,
      question: "The World Bank, Development Indicators Database",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq3} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_development_indicators_dat.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 4,
      question: "The World Economic Forum, Global Competitiveness Index",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq4} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_economic_forum.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 5,
      question: "Atlantic Council, Central Bank Digital Currency Tracker",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq5} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_atlantic_council.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 6,
      question:
        "The International Monetary Fund, Financial Access Survey (FAS)",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq6} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_international_monetary_fun.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 7,
      question: "GSMA, Mobile Money Deployment Tracker",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq7} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_gsma_mobile_money_deployme.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 8,
      question: "The World Bank, Identification For Development",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq8} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_bank_identification.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 9,
      question: "Standard & Poor, Global Financial Literacy Survey",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq9} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_global_financial_literacy.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 10,
      question: "The World Bank, Jobs Indicators",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq3} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_bank_jobs_indicators.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 11,
      question: "The World Bank, Poverty And Inequality Platform",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq10} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_bank_poverty_and_ine.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 12,
      question: "GSMA, Mobile Money Regulatory Index",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq11} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_gsma_mobile_money_regulato.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 13,
      question: "The World Bank, Global Fintech-Enabling Regulations Database",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq12} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_global_fintech_enabling_r.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 14,
      question: "African Development Bank, African Information Highway",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq13} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_african_development_bank.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 15,
      question: "GSMA, Mobile Money Prevalence Index",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq14} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_gsma_mobile_money_prevalen.value,
            }}
          ></div>
          <figure className="faqFigure my-5">
            <Image src={formulaImg} alt="formula" />
          </figure>
        </>
      ),
    },
    {
      id: 16,
      question: "SME Finance Forum, MSME Finance Gap Database",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq15} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_sme_finance_forum.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 17,
      question: "The World Bank, Education Statistics",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq16} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_bank_education_stati.value,
            }}
          ></div>
        </>
      ),
    },
    {
      id: 18,
      question: "The World Bank, Health Nutrition And Population",
      answer: (
        <>
          <figure className="faqFigure my-5">
            <Image src={allImages.datafaq17} alt="" />
          </figure>
          <div
            className={styles.acc}
            dangerouslySetInnerHTML={{
              __html: pageData?.field_world_bank_health_nutritio.value,
            }}
          ></div>
        </>
      ),
    },
  ];

  return (
    <main className={`${styles.overview} mt-24`}>
      <section
        className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100"
        id="top"
      >
        <ShowScroll />
        <article className="w-full lg:w-6/12 space-y-5 pl-24">
          <h2 className="text-2xl lg:text-5xl text-pryColor font-semibold">
            {pageData?.field_hero_text || g("load")}
          </h2>
          <p>{pageData?.field_dfi_hero_body || g("load")}</p>
        </article>
        <figure className="flex-1">
          <Image
            src={allImages.overviewHero}
            alt=""
            className="!w-full !h-full"
          />
        </figure>
      </section>

      {pageQuery?.isLoading ? (
        <div className={style.loadingBx}>
          <CircularProgress color="inherit" size="50px" />
          <p className="mt-4">{g("load")}</p>
        </div>
      ) : (
        <section className="container py-10  ">
          <h5 className="text-xl font-medium text-pryColor">Page guide</h5>
          <div className="space-x-2 my-5">
            <PageTabBtns data={tabData} />
          </div>
          <hr className="text-grayish-150" />

          <article
            id="digital"
            className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
          >
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              {pageData?.field_challenges_title}
            </h3>

            <div
              className={styles.bMap}
              dangerouslySetInnerHTML={{
                __html: pageData?.field_challenges_text_before_map[0].value,
              }}
            ></div>

            <Map />

            {/* <ul className="list-disc pl-5 space-y-4 mt-8">
              <li>
                <b> Availability:</b> For some African countries, there is very
                limited data that is collected and available. Francophone Africa
                and smaller, low-income nations tend to have less data
                available.
              </li>
              <li>
                <b> Availability of Data by Country:</b>
               
              </li>
              <li>
                <b>Timeliness: </b>Often the available data is outdated,
                particularly where there are limited resources to run regular
                surveys.
              </li>
              <li>
                <b>Standardisation:</b> There are a variety of funders and
                statistics organisations that commission data  using different
                methodologies, causing a lack of standardisation.
              </li>
            </ul> */}

            <div
              className={styles.bMap}
              dangerouslySetInnerHTML={{
                __html: pageData?.field_challenges_text_after_map[0].value,
              }}
            ></div>
          </article>

          <article
            id="data"
            className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
          >
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              {pageData?.field_what_to_look_for}
            </h3>
            <p>{pageData?.field_what_to_look_for_text}</p>
            <AccordionComponent data={dataToLookFor} />{" "}
          </article>

          <article
            id="Source-Databases"
            className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 "
          >
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              {pageData?.field_source_db_title}
            </h3>
            <p>
              {/* We explain the history, context and methodologies of the databases
              used in this portal. You can also explore details on each of the
              indicators found in these databases (i.e. how they are defined and
              calculated) on the home page */}
              {pageData?.field_source_db_text}
            </p>
            <AccordionComponent data={sourceDBData} />{" "}
          </article>

          {/* <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Africanenda, State of Inclusive Instant Payment Systems Report
          </h3>
          <p>
            AfricaNenda is an initiative dedicated to promoting digital payment
            systems across the African continent to drive inclusive growth and
            financial inclusion. The organization produces an annual report
            called the State of Inclusive Instant Payment Systems (SIIPS) in
            Africa, which provides crucial insights into the evolving landscape
            of digital payments in the region. AfricaNenda conducts extensive
            research using both qualitative and quantitative methods, including
            stakeholder interviews, case studies, and data analysis from various
            sources across African countries. The SIIPS report seeks to identify
            challenges and opportunities in the digital payments landscape,
            providing actionable insights for stakeholders. The report covers
            African countries, with a focus on regions with significant
            potential for digital payment adoption. It highlights key trends in
            mobile money, fintech innovations, regulatory frameworks, and
            infrastructure development necessary for scaling digital payments in
            Africa. The report is used by policy makers, financial service
            providers, and investors to inform strategies that support the
            expansion of digital payment ecosystems across the African
            continent. FSD NETWORK, FINSCOPE SURVEY <br /> <br />
            The Finscope Survey is a comprehensive research initiative that
            provides valuable insights into financial behavior, access, and
            usage across various demographics in African countries. Launched by
            FinMark Trust in 2003, this survey has become a crucial tool for
            understanding and enhancing financial inclusion in the region.
            <br /> <br />
            Spearheaded by the Financial Sector Deepening (FSD) Network,
            Finscope Surveys have been conducted in numerous African countries,
            offering a broad perspective on national financial inclusion trends
            across the continent. Data is collected through nationally
            representative surveys involving face-to-face interviews with adults
            aged 16 and above, employing a multi-stage sampling technique to
            ensure diversity and accuracy in findings.
            <br /> <br />
            The surveys aim to identify barriers to access and usage of
            financial services at a national level, thereby informing policy and
            strategic interventions to improve financial inclusion in the
            countries in which the survey was conducted. The survey covers
            various aspects such as banking, savings, credit, insurance, and
            remittances, as well as exploring informal financial practices and
            digital financial services. These findings are utilized by African
            governments, financial institutions, and development organizations
            to design effective policies and products aimed at increasing
            financial inclusion in the region.
          </p>
        </article>
        <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            The World Bank, World Development Indicators Database
          </h3>
          <p>
            The World Bank's World Development Indicators (WDI) provide current
            global development data sourced from reputable entities. With over
            1,500 time series indicators covering 217 economies and more than 40
            country groups, the WDI database offers insights into a wide range
            of topics, including poverty, inequality, population dynamics,
            education, labor, health, gender, environment, and the economy.{' '}
            <br /> This extensive dataset, with many indicators dating back over
            60 years, is an invaluable resource for policymakers, researchers,
            and analysts. <br />
            The WDI represents decades of collaborative effort, involving field
            workers conducting censuses and household surveys, as well as
            national and international statistical agencies developing essential
            nomenclature, classifications, and standards. <br /> This collective
            endeavor ensures the reliability and comparability of the data,
            making it a trusted source for monitoring development progress,
            identifying trends, and informing policy decisions. <br />
            Utilized in various publications, websites, and applications of the
            World Bank, including the Open Data site, the Atlas of Sustainable
            Development Goals, and the Corporate Scorecard, the WDI serves as a
            cornerstone for those seeking reliable development data.
          </p>
        </article>

        <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            The World Bank, Health Nutrition and Population
          </h3>
          <p>
            The World Bank's Health, Nutrition and Population Statistics (HNP)
            database is a comprehensive resource for global health and
            demographic data developed by the World Bank's Development Economics
            Data Group (DECDG) and Health, Nutrition and Population Global
            Practice. The database includes about 470 indicators covering a wide
            range of topics such as demography, health financing, health system,
            immunisation, infectious diseases, nutrition, population
            andreproductive health.
            <br /> <br />
            The Health, Nutrition and Population Statistics (HNP) database
            serves as a vital tool for policymakers, researchers, and
            development organisations to monitor health trends, analyse health
            systems, and inform evidence-based decisions. The database provides
            crucial information on various aspects of global health, including
            HIV/AIDS, malaria, tuberculosis, non-communicable diseases, causes
            of death, surgery, and access to clean water and sanitation.
          </p>
        </article>
        <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            The World Bank, Jobs Indicators{' '}
          </h3>
          <p>
            The World Bank's Global Jobs Indicators Database (JOIN) is a
            comprehensive resource for labour market data, covering 168
            countries and 1,802 surveys. This database provides more than 100
            nationally representative indicators on various aspects of
            employment, including labour force status, employment type, sector
            and occupation composition, education levels, hours worked, and
            earnings. JOIN offers disaggregated data for different worker
            categories, such as urban/rural, gender, age groups, and education
            levels. <br /> <br />
            JOIN serves as a vital tool for policymakers, researchers, and
            development organisations to analyse labour market trends and inform
            evidence-based decisions. By providing standardised and comparable
            indicators across countries, JOIN supports efforts to understand
            employment challenges, design effective job creation strategies, and
            monitor progress towards achieving employment-related development
            goals. The database's comprehensive coverage of labour market
            aspects enables in-depth analysis of workforce dynamics and
            contributes to the World Bank's mission of promoting sustainable
            economic growth and poverty reduction through improved employment
            opportunities.
          </p>
        </article>
        <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            {' '}
            The World Bank, Poverty and Inequality Platform
          </h3>

          <p>
            The World Bank's Poverty and Inequality Platform (PIP) is a
            comprehensive interactive tool for accessing global poverty and
            inequality data. PIP is the result of a close collaboration between
            World Bank staff across the Development Data Group, the Development
            Reseacrh Group, and the Poverty and Equity Global Practice. PIP
            provides regional, global, and country-level poverty estimates
            dating back to 1981. The platform draws on income or detailed
            consumption data from nearly 2,400 household surveys across 170
            countries, with the 2019 estimates based on surveys of more than 2
            million randomly sampled households. <br /> <br />
            PIP serves as a vital resource for policymakers, researchers, and
            development organisations to analyse poverty trends and inform
            evidence-based decisions. Users can access poverty estimates for
            countries and regions at various poverty lines, view user-friendly
            dashboards with graphs illustrating trends in poverty and
            inequality, and explore country briefs. By providing this
            comprehensive poverty and inequality data, PIP supports efforts to
            monitor global poverty reduction progress and design effective
            strategies to improve living standards worldwide.
          </p>
        </article> */}
        </section>
      )}
    </main>
  );
}
