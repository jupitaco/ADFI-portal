<<<<<<< HEAD
import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./overview.module.scss";
import Link from "next/link";
import AccordionComponent from "@/components/ui/AccordionComponent";
import { dataToLookFor, sourceDBData } from "@/lib/constants";
import Map from "./Map";
=======
import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import styles from './overview.module.scss';
import Link from 'next/link';
import AccordionComponent from '@/components/ui/AccordionComponent';
import { dataToLookFor, sourceDBData } from '@/lib/constants';
import PageTabBtns from '../components/PageTabBtns';

const tabData = [
  {
    id: '#digital',
    title: 'The Challenges of Digital Financial Inclusion Data in Africa',
  },
  { id: '#data', title: 'Data: What to Look For' },
  { id: '#Source-Databases', title: 'Source Databases' },
];
>>>>>>> ca0191a42860b6756ab312064f07472aca948f38

export default function page() {
  return (
    <main className={`${styles.overview} mt-24`}>
<<<<<<< HEAD
      <section className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100">
        <article className="w-full lg:w-6/12 space-y-5 pl-20">
          <h2 className="text-2xl lg:text-5xl text-pryColor font-semibold">
            DFI Data Overview
          </h2>
          <p>
            We unpack the challenges with DFI data on the continent, explain
            where to find and how to use different databases and DFI indicators.{" "}
            <br /> <br />
            Explore to learn more about where to find important Digital
            Financial Inclusion data, how to use and interpret it appropriately.
            We also unpack some of the critical challenges related to Digital
            Financial Inclusion data across the continent.
=======
      <section className='  flex flex-wrap justify-between gap-3 items-center bg-grayish-100'>
        <article className='w-full lg:w-6/12 space-y-5 pl-24'>
          <h2 className='text-2xl lg:text-5xl text-pryColor font-semibold'>
            Digital Financial Inclusion Data Overview
          </h2>
          <p>
            We unpack the challenges with digital financial inclusion data on
            the continent, explain where to find and how to use different
            databases and indicators. <br />
            Learn more about where to find important digital financial inclusion
            data, how to use and interpret it appropriately. 
>>>>>>> ca0191a42860b6756ab312064f07472aca948f38
          </p>
        </article>
        <figure className="flex-1">
          <Image
            src={allImages.overviewHero}
            alt=""
            className="!w-full !h-full"
          />
        </figure>
      </section>

<<<<<<< HEAD
      <section className="container py-10  ">
        <h5 className="text-xl font-medium text-pryColor">Page guide</h5>
        <div className="space-x-2 my-5">
          <Link
            href="#digital"
            className="border border-grayish-200 bg-grayish-150 p-2"
          >
            The Challenges of Digital Financial Inclusion Data in Africa
          </Link>
          <Link
            href="#data"
            className="border border-grayish-200 bg-grayish-150 p-2"
          >
            Data: What to Look For
          </Link>
          <Link
            href="#Source-Databases"
            className="border border-grayish-200 bg-grayish-150 p-2"
          >
            Source Databases
          </Link>
=======
      <section className='container py-10  '>
        <h5 className='text-xl font-medium text-pryColor'>Page guide</h5>
        <div className='space-x-2 my-5'>
          <PageTabBtns data={tabData} />
>>>>>>> ca0191a42860b6756ab312064f07472aca948f38
        </div>
        <hr className="text-grayish-150" />

        <article
          id="digital"
          className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
        >
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            The Challenges of Digital Financial Inclusion Data in Africa
          </h3>

          <p>
            Reliable, timely, comprehensive and comparable data is key for
            evidence-based decision making. Yet, data across the continent is
            disparate, incomplete and often outdated. This compromises the
            ability to pinpoint barriers to digital financial inclusion and
            design targeted solutions. Reaching the most excluded with quality
            digital financial solutions requires stakeholders to invest in data
            gathering, and standardise what data is collected and how it is
            collected. We see three critical data challenges that require
            collective action to address:
          </p>

          <ul className="list-disc pl-5 space-y-4 mt-8">
            <li>
              <b> Availability:</b> For some African countries, there is very
              limited data that is collected and available. Francophone Africa
              and smaller, low-income nations tend to have less data available.
            </li>
            <li>
              <b> Availability of Data by Country:</b>
              <Map />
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
          </ul>

          <p>
            These challenges limit how comparable digital financial inclusion
            data is across the continent. Comparability is a really important
            driver in decision making as it provides context. For example, if we
            want to understand the levels of uptake of financial services in a
            country, we might look at neighbouring countries, a regional average
            or countries of a similar income group. But if the time periods for
            two different countries are not the same or if the data is collected
            in a different way, then the comparison may not be robust or
            insightful. 
          </p>
        </article>

        <article
          id="data"
          className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
        >
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            Data: What To Look For
          </h3>
          <p>
            There are also trade-offs between the types of data you use. This
            site uses three main types of data sources: Indices, Survey Data and
            Administrative Data.
          </p>
          <AccordionComponent data={dataToLookFor} />{" "}
        </article>

        <article
          id="Source-Databases"
          className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 "
        >
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            Source Databases
          </h3>
          <p>
            We explain the history, context and methodologies of the databases
            used in this portal. You can also explore details on each of the
            indicators found in these databases (i.e. how they are defined and
            calculated) on the home page
          </p>
          <AccordionComponent data={sourceDBData} />{" "}
        </article>

<<<<<<< HEAD
        <article className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 ">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
=======
        {/* <article className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
>>>>>>> ca0191a42860b6756ab312064f07472aca948f38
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
        <article className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 ">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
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

        <article className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 ">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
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
        <article className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 ">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            The World Bank, Jobs Indicators{" "}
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
        <article className="flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 ">
          <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
            {" "}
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
    </main>
  );
}
