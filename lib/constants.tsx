import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import formula from '@/public/images/formula.png';
import {
  AtmCalc,
  BankCalc,
  CheapestCalc,
  CoverageCalc,
  ElectricityCalc,
  GeoCalc,
  GeoGDP,
  GeoPop,
  IndexCal,
  InsuranceCalc,
  InternetCalc,
  LiteracyCalc,
  MobileCalc,
  MobileMoneyCalc,
  MobileTransCalc,
  MoneyAgentCalc,
  NumPolicyCalc,
  SMEDepoCalc,
  SMELoanCalc,
  SubCalc,
  UnregisteredCalc,
  ValCalc,
} from '@/public/svgs/Exportsvgs';

export const sourceDBData = [
  {
    id: 1,
    question: 'The World Bank, Global Findex Database',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq1} alt='' />
        </figure>
        <p className='mt-10'>
          The Global Findex Database was first launched in 2011 by the World
          Bank, with funding from the Bill and Melinda Gates Foundation. The
          database is the most prominent demand-side (customer) survey for
          financial inclusion that looks at how adults save, borrow, make
          payments and manage financial risk.
          <br />
          <br />
          The Global Findex Database is primarily concerned with financial
          inclusion, with measures that hone in on the usage and access to
          formal and informal financial services. It also includes some
          indicators of fundamental digital infrastructure like mobile phone
          use.  <br />
          The Findex database surveys individuals aged 15 years and above and
          the accompanying report is usually published every three years: 2011,
          2014, 2017. The 2020 release was delayed due to the COVID-19 pandemic
          and was gathered in 2021 and published in July 2022. The coverage of
          the Global Findex survey varies with each release, covering
          approximately 150,000 people in over 140 countries. In 2021,
          approximately 128,000 people in 123 economies were surveyed.  <br />{' '}
          <br />
          Prior to the COVID-19 pandemic, the Global Findex conducted telephonic
          surveys. In localities where telephone coverage represents less than
          80% of the population, face-to-face surveys were undertaken. Due to
          ongoing COVID-19–related restrictions and the limitations placed on
          face-to-face interviewing, phone based interviews were conducted in 67
          economies that had been surveyed face-to-face in 2017. <br /> <br />
          Data weighting is used to ensure a nationally representative sample
          for each country. In some cases, regions are excluded due to security
          concerns or accessibility issues. For example, in the 2021 survey
          regions representing about 10% of the population were excluded in
          Mozambique for security reasons.
        </p>
      </>
    ),
  },
  {
    id: 2,
    question: 'GSMA, Mobile connectivity index',
    answer: (
      <>
        <figure className='faqFigure  my-5'>
          <Image src={allImages.datafaq2} alt='' />
        </figure>
        <p className='mt-10'>
          The Mobile Connectivity Index (MCI) was established in 2015 by the
          GSMA to propel digital inclusion and mobile internet connectivity. The
          MCI indicators measure and track mobile internet connectivity enablers
          and are updated annually and may be retrospectively adjusted. While
          some data points are sourced from GSMA Intelligence, others are taken
          from external sources such as the ITU and Tarfica. <br /> <br />
          The MCI covers 170 countries and consists of 46 indicators that are
          rolled up into a single index value for each country. These input
          indicators cover the key enablers of mobile internet adoption:
          infrastructure, affordability, consumer readiness and content and
          services. Each of these four enablers are given an equal weighting
          (25%) to derive the overall value. Within these enablers, multiple
          metrics carry different weights. <br /> <br />
          The use of indexes by the GSMA necessitates normalisation, this
          ensures that all units of measurement and ranges in the input data are
          accounted for. Following this, all indicators have the same
          orientation and are comparable, with a higher score representing a
          better rating. In order to normalise, GSMA employs the minimum-maximum
          method. The minimum-maximum method ensures that indices lie between 0
          and 100 using the formula below:
        </p>
        <p>
          Where Iq,c represents the indicator - which is a normalised
          minimum-maximum value. xq,c represents the value of the input data.
          The subscripts “q” and “c” in the equation represent indicator and
          country respectively.
          <br /> <br />
          The Index is constructed in accordance with best practice guidelines
          of the OECD and European Commission's Joint Research Centre.{' '}
        </p>
        <div className='my-5'>
          <IndexCal />
        </div>

        <p>
          Where Iq,c represents the indicator - which is a normalised
          minimum-maximum value. xq,c represents the value of the input data.
          The subscripts “q” and “c” in the equation represent indicator and
          country respectively.
          <br />
          <br />
          The Index is constructed in accordance with best practice guidelines
          of the OECD and European Commission's Joint Research Centre.{' '}
        </p>
      </>
    ),
  },
  {
    id: 31,
    question: 'Africanenda, State of Inclusive Instant Payment Systems Report',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq3} alt='' />
        </figure>
        <p className='mt-10'>
          AfricaNenda is an initiative dedicated to promoting digital payment
          systems across the African continent to drive inclusive growth and
          financial inclusion. The organization produces an annual report called
          the State of Inclusive Instant Payment Systems (SIIPS) in Africa,
          which provides crucial insights into the evolving landscape of digital
          payments in the region. <br /> AfricaNenda conducts extensive research
          using both qualitative and quantitative methods, including stakeholder
          interviews, case studies, and data analysis from various sources
          across African countries. <br />
          The SIIPS report seeks to identify challenges and opportunities in the
          digital payments landscape, providing actionable insights for
          stakeholders. The report covers African countries, with a focus on
          regions with significant potential for digital payment adoption. It
          highlights key trends in mobile money, fintech innovations, regulatory
          frameworks, and infrastructure development necessary for scaling
          digital payments in Africa. The report is used by policy makers,
          financial service providers, and investors to inform strategies that
          support the expansion of digital payment ecosystems across the African
          continent.
        </p>
      </>
    ),
  },
  {
    id: 32,
    question: 'FSD Network, Finscope Survey',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq3} alt='' />
        </figure>
        <p className='mt-10'>
          The Finscope Survey is a comprehensive research initiative that
          provides valuable insights into financial behavior, access, and usage
          across various demographics in African countries. Launched by FinMark
          Trust in 2003, this survey has become a crucial tool for understanding
          and enhancing financial inclusion in the region.
          <br /> <br />
          Spearheaded by the Financial Sector Deepening (FSD) Network, Finscope
          Surveys have been conducted in numerous African countries, offering a
          broad perspective on national financial inclusion trends across the
          continent. Data is collected through nationally representative surveys
          involving face-to-face interviews with adults aged 16 and above,
          employing a multi-stage sampling technique to ensure diversity and
          accuracy in findings.
          <br /> <br />
          The surveys aim to identify barriers to access and usage of financial
          services at a national level, thereby informing policy and strategic
          interventions to improve financial inclusion in the countries in which
          the survey was conducted. The survey covers various aspects such as
          banking, savings, credit, insurance, and remittances, as well as
          exploring informal financial practices and digital financial services.
          These findings are utilized by African governments, financial
          institutions, and development organizations to design effective
          policies and products aimed at increasing financial inclusion in the
          region.
        </p>
      </>
    ),
  },
  {
    id: 3,
    question: 'The World Bank, Development Indicators Database',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq3} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's World Development Indicators (WDI) provide current
          global development data sourced from reputable entities. With over
          1,500 time series indicators covering 217 economies and more than 40
          country groups, the WDI database offers insights into a wide range of
          topics, including poverty, inequality, population dynamics, education,
          labor, health, gender, environment, and the economy. This extensive
          dataset, with many indicators dating back over 60 years, is an
          invaluable resource for policymakers, researchers, and analysts.{' '}
          <br /> <br />
          The WDI represents decades of collaborative effort, involving field
          workers conducting censuses and household surveys, as well as national
          and international statistical agencies developing essential
          nomenclature, classifications, and standards. This collective endeavor
          ensures the reliability and comparability of the data, making it a
          trusted source for monitoring development progress, identifying
          trends, and informing policy decisions. <br /> <br />
          Utilized in various publications, websites, and applications of the
          World Bank, including the Open Data site, the Atlas of Sustainable
          Development Goals, and the Corporate Scorecard, the WDI serves as a
          cornerstone for those seeking reliable development data.
        </p>
      </>
    ),
  },
  {
    id: 4,
    question: 'The World Economic Forum, Global Competitiveness Index',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq4} alt='' />
        </figure>
        <p className='mt-10'>
          The Global Competitiveness Index (GCI) by the World Economic Forum
          (WEF) is concerned with sustainable economic growth and prosperity.
          The GCI is the WEF’s contribution to assist policymakers, researchers
          and decision makers in understanding developmental challenges. The GCI
          is usually released annually - accompanying the Global Competitiveness
          Report of the WEF, however; due to COVID-19 restrictions the next
          iteration will be released in 2023.
          <br /> <br />
          The GCI covers approximately 140 countries covering 12 pillars from
          institutions and infrastructure to innovation. The pillars are
          informed by factors which are considered to be essential for improving
          productivity by empirical and theoretical research where the WEF
          considers productivity as the leading determinant for sustained
          economic growth. The index is compiled through two main sources: data
          from international organisations and surveys with executives leaders.
        </p>
      </>
    ),
  },
  {
    id: 5,
    question: 'Atlantic Council, Central Bank Digital Currency Tracker',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq5} alt='' />
        </figure>
        <p className='mt-10'>
          The Central Bank Digital Currency (CBDC) Tracker was first launched in
          2020 and updated in 2021 by the Atlantic Council’s GeoEconomics
          Centre. The GeoEconomics Centre aims to shape a better global economic
          future, primarily through impactful visualisation and communication of
          data. The Centre works along three main pillars: the Future of
          Capitalism; the Future of Money and the Economic Statecraft
          Initiative. 
          <br /> <br />
          The Tracker features data for over 100 countries on the state of CBDC
          development through six key stages from inactive to launched. Over and
          above tracking the level of CBDC activity, the database documents the
          specific design choices of CBDCs across different counties for
          considerations like underlying technology, governance and security.
          This information is collected from Central Banks, reputable third
          party sources like Bloomberg.com and supplemented by the Atlantic
          Council’s own research.
        </p>
      </>
    ),
  },
  {
    id: 6,
    question: 'The International Monetary Fund, Financial Access Survey (FAS)',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq6} alt='' />
        </figure>
        <p className='mt-10'>
          Launched in 2009, the International Monetary Fund’s Financial Access
          Survey (FAS) is the leading supply-side data source for financial
          inclusion, providing annual data on the access to and use of financial
          services and products. The FAS aims to support policy makers monitor
          financial inclusion and compare performance with other countries. Nine
          FAS indicators have been sanctioned by the G20 as their financial
          inclusion indicators, primarily relating to the prevalence of physical
          distribution points. <br /> <br />
          The FAS is an administrative data source. Each year central banks and
          other financial regulators in 189 countries collect and submit their
          data to the IMF. The data is disaggregated by financial service
          providers (e.g commercial banks and microfinance institutions) and
          contains 121 time-series data points. 70 of these are normalised by
          the FAS for easier cross-country comparability. Tha FAS uses data from
          the World Bank World Development Indicators database as denominators
          in these normalised metrics. For example, the World Bank Development
          Indicators adult population (15 years and older) is used to calculate
          ATMs per 100,000, and GDP is used to calculate the value of mobile
          money transactions as a % of GDP.
        </p>
      </>
    ),
  },
  {
    id: 7,
    question: 'GSMA, Mobile Money Deployment Tracker',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq7} alt='' />
        </figure>
        <p className='mt-10'>
          The Mobile Money Deployment Tracker by the GSMA was launched in 2010
          as a global directory of live mobile money services. The GSMA Mobile
          Money programme makes use of primary and secondary sources and updates
          the Deployment Tracker monthly. <br /> <br />
          In order for a mobile service to be included in the Mobile Money
          Tracker, it needs to fulfil 4 criterion:
        </p>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>The mobile money service must be available to the unbanked.</li>
          <li>
            The mobile money service must enable the user to transfer money and
            receive payments using their mobile phone.
          </li>
          <li>
            Mobile money services which utilise mobile phones as substitutes for
            traditional banking products are not included in the Deployment
            Tracker e.g., Apple Pay and Google Pay as substitutes for a
            traditional bank card.
          </li>
          <li>
            The mobile money service must provide a network of physical
            transaction points which increase the accessibility of the service.
            The network of physical transaction points must be greater than the
            service provider’s formal outlets. Mobile money agents are an
            example of physical transaction points.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 8,
    question: 'The World Bank, Identification For Development',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq8} alt='' />
        </figure>
        <p className='mt-10'>
          The Identification for Development (ID4D) initiative was launched by
          the World Bank in 2015. ID4D engages in digital ID and civil
          registration ecosystems which facilitate increased access to superior
          services and enable all people to exercise their rights. ID4D reports
          are published annually. The purpose of the ID4D dataset is to estimate
          the number of individuals without proof of legal identity. <br />{' '}
          <br />
          ID4D compiles quantitative data across 151 countries and based on
          official data from ID authorities, UNICEF birth registration data as
          well as voter registration in the ID4D Global Dataset. The ID4D Global
          Dataset estimates include all people aged 0 and above. 
          <br />
          The team also collects qualitative data by conducting surveys in 99
          countries in collaboration with the World Bank’s Findex team and
          compiles this data in the ID4D-Findex Survey Data. These surveys
          target individuals aged 15 and above. 
          <br /> <br />
          The ID4D-Findex Survey Data is nationally representative and consists
          of one indicator - ID coverage. The ID4D Global Dataset consists of
          three indicators: “Under-5 birth registration” ,
          “National/foundational ID registration data from ID authorities” as
          well as “Voter registration” which is used as a proxy for proof of
          identity where the previous indicator is not available.
        </p>
      </>
    ),
  },
  {
    id: 9,
    question: 'The World Bank, Identification For Development',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq9} alt='' />
        </figure>
        <p className='mt-10'>
          In 2014, Standard and Poor (S&P) released the S&P Global FinLit Survey
          in collaboration with the World Bank Research Development Group,
          Gallup Inc. and the Global Financial Literacy Excellence. The S&P
          Global Finlit Survey was envisaged as “the most comprehensive global
          measurement of financial literacy.”
          <br />
          <br />
          The S&P Global Finlit Survey conducted interviews with over 150,000
          adults across 148 countries. Financial literacy was tested for four
          basic financial concepts: risk diversification; inflation; numeracy
          and compound interest across five survey questions with one correct
          answer per question.
          <br />
          <br />
          Survey respondents were randomly selected and the surveyors made use
          of face-to-face interviews where telephone coverage was less than 80%
          of the population. Data weighting was undertaken with each country’s
          sample data to ensure national representativeness.
        </p>
      </>
    ),
  },
  {
    id: 10,
    question: 'The World Bank, Jobs Indicators',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq3} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Global Jobs Indicators Database (JOIN) is a
          comprehensive resource for labour market data, covering 168 countries
          and 1,802 surveys. This database provides more than 100 nationally
          representative indicators on various aspects of employment, including
          labour force status, employment type, sector and occupation
          composition, education levels, hours worked, and earnings. JOIN offers
          disaggregated data for different worker categories, such as
          urban/rural, gender, age groups, and education levels.
          <br /> <br />
          JOIN serves as a vital tool for policymakers, researchers, and
          development organisations to analyse labour market trends and inform
          evidence-based decisions. By providing standardised and comparable
          indicators across countries, JOIN supports efforts to understand
          employment challenges, design effective job creation strategies, and
          monitor progress towards achieving employment-related development
          goals. The database's comprehensive coverage of labour market aspects
          enables in-depth analysis of workforce dynamics and contributes to the
          World Bank's mission of promoting sustainable economic growth and
          poverty reduction through improved employment opportunities.
        </p>
      </>
    ),
  },
  {
    id: 11,
    question: 'The World Bank, Poverty And Inequality Platform',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq10} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Poverty and Inequality Platform (PIP) is a
          comprehensive interactive tool for accessing global poverty and
          inequality data. PIP is the result of a close collaboration between
          World Bank staff across the Development Data Group, the Development
          Reseacrh Group, and the Poverty and Equity Global Practice. PIP
          provides regional, global, and country-level poverty estimates dating
          back to 1981. The platform draws on income or detailed consumption
          data from nearly 2,400 household surveys across 170 countries, with
          the 2019 estimates based on surveys of more than 2 million randomly
          sampled households.
          <br /> <br />
          PIP serves as a vital resource for policymakers, researchers, and
          development organisations to analyse poverty trends and inform
          evidence-based decisions. Users can access poverty estimates for
          countries and regions at various poverty lines, view user-friendly
          dashboards with graphs illustrating trends in poverty and inequality,
          and explore country briefs. By providing this comprehensive poverty
          and inequality data, PIP supports efforts to monitor global poverty
          reduction progress and design effective strategies to improve living
          standards worldwide.
        </p>
      </>
    ),
  },
  {
    id: 12,
    question: 'GSMA, Mobile Money Regulatory Index',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq11} alt='' />
        </figure>
        <p className='mt-10'>
          The Mobile Money Regulatory Index (MMRI) was established in 2018 by
          the GSMA to measure the effectiveness of national mobile money
          regulatory frameworks. The MMRI is concerned with the regulatory
          enablers of mobile money adoption and provides specific insights into
          policy areas. <br /> <br />
          The MMRI is released annually, covers 90 countries and includes 26
          indicators. The MMRI regulations are categorised as either enabling or
          non-enabling and are categorised below six pillars: Authorisation,
          Consumer protection, Transaction limits, Know-Your-Customer (KYC),
          Agent Networks and Investment Infrastructure environment. Each of the
          pillars carry equal weighting at 15%, except Authorisation which is
          weighted 25%. In order to aggregate the data into an overall index
          score, an arithmetic aggregation across the index is applied. 
          <br /> <br />
          The Index is constructed in accordance with best practice guidelines
          of the OECD and European Commission's Joint Research Centre.
        </p>
      </>
    ),
  },
  {
    id: 13,
    question: 'The World Bank, Global Fintech-Enabling Regulations Database',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq12} alt='' />
        </figure>
        <p className='mt-10'>
          The Global Fintech-Enabling Regulations Database was launched in 2021
          by the World Bank. The Database is a curated catalogue of enabling
          laws, regulations and guidelines for digital financial services and
          fintech technology. The Global Fintech-Enabling Regulations Database
          is the World Bank’s contribution to policymakers, researchers and
          development organisations to enable them to identify, compare and
          contrast the merits of the legislatures which govern the fintech
          landscape. <br /> <br />
          The Global Fintech-Enabling Regulations Database covers approximately
          200 countries. The data is collected through desk based interviews and
          supplemented by the in-country knowledge that the World Bank Group is
          able to provide through their regional branches. The database
          identifies 15 country level regulations; 6 fintech specific
          regulations and 6 foundational fintech regulations which are
          visualised as the number of countries where that regulation is present
          vs the number of countries where that regulation is not present.
        </p>
      </>
    ),
  },
  {
    id: 14,
    question: 'African Development Bank, African Information Highway',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq13} alt='' />
        </figure>
        <p className='mt-10'>
          Following the African Union Summit in 2012, The Africa Information
          Highway (AIH) was developed by the Statistics Department of the
          African Development Bank (AfDB) to significantly increase public
          access to official and other statistics across Africa, and support
          African countries with improving data quality, management and
          dissemination. The AIH is a mega network of live open data platforms,
          electronically linking all African countries and 16 regional
          organisations.  <br /> <br />
          The AIH gives users access to a wide range of development data from
          multiple international and national official sources, making it a one
          single-stop portal for the capturing and sharing of development data
          across Africa. Since its launch, the AIH has expanded to include a
          variety of topically-specific portals, which includes among others:
        </p>

        <ul className='list-disc pl-5 space-y-4 my-6'>
          <li>African Economic Outlook</li>
          <li>Socio-economic Indicators Database</li>
          <li>Africa Infrastructure Databases</li>
          <li>Agricultural Database</li>
          <li>National Account Database</li>
          <li>Selected Sustainable Development Goals Indicators</li>
        </ul>

        <p>
          The AIH allows various users, such as policymakers, analysts,
          researchers, business leaders and investors around the world, to gain
          access to reliable and timely data on Africa. Users are able to
          perform comprehensive cross-country/regional analysis, visualise time
          series indicators over a period of time, use presentation-ready
          graphics or develop their own.
        </p>
      </>
    ),
  },
  {
    id: 15,
    question: 'GSMA, Mobile Money Prevalence Index',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq14} alt='' />
        </figure>
        <p className='mt-10'>
          The Mobile Money Prevalence Index (MMPI) was established in 2021 by
          the GSMA to measure the level of mobile-led financial inclusion at the
          country-level. The MMPI is based on primary and secondary data, and
          collected annually to inform the GSMA flagship ‘State of Industry
          Report’.
          <br /> <br />
          As a composite index, the MMPI consists of three components: the Adult
          Penetration Rate (APR), the Activity Rate Index (ARI), and the Agent
          Distribution Index (ADI). The MMPI uses a geometric mean to ensure
          that one component cannot be compensated by movement in another, and
          is calculated as follows:
        </p>
        <figure className='faqFigure my-5'>
          <Image src={formula} alt='' />
        </figure>
      </>
    ),
  },
  {
    id: 16,
    question: 'SME Finance Forum, MSME Finance Gap Database',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq15} alt='' />
        </figure>
        <p className='mt-10'>
          The MSME Finance Gap Database was initially developed in 2010, and
          then updated in 2018, to estimate the unmet demand for financing from
          micro, small, and medium enterprises in developing countries. It
          covers 128 countries and provides more accurate, country-level
          estimates of the finance gap. This data helps policymakers, financial
          institutions, and development organisations better understand and
          address the financing needs of MSMEs worldwide. The database uses an
          innovative methodology to assess both the supply of and demand for
          MSME finance on a global scale.  <br /> <br /> The methodology follows
          a 3 step approach:
        </p>
        <ul className='flex flex-col gap-4 mb-6'>
          <li>
            {' '}
            1. Benchmarking: Benchmarks the prototypical financing environment
            where MSME credit markets function with minimal imperfections. This
            includes Australia, Canada, Denmark, Germany, the United Kingdom,
            the United States of America and others.
          </li>
          <li>
            2. Potential demand for MSME finance: The benchmarks are then
            applied to the MSMEs in each operating category in emerging
            economies where the gap is to be calculated.
          </li>
          <li>
            3. Existing supply of MSME finance: Existing lending to MSMEs by
            financial institutions data for 71 countries was sourced from the
            IMF’s Financial Access Survey, and the OECD’s SME Scorecard. The
            remaining data was estimated using a cross-sectional OLS regression
            framework. 
          </li>
        </ul>
        <p>
          The MSME finance gap is then calculated by subtracting the existing
          supply of finance in step 3 from the potential demand for finance
          calculated in step 2.
        </p>
      </>
    ),
  },
  {
    id: 17,
    question: 'The World Bank, Education Statistics',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq16} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Education Statistics (EdStats) database is a
          comprehensive resource for global education data, covering over 200
          countries and territories. Developed by the World Bank Education Group
          and the Development Economics Data Group, EdStats contains
          approximately 2,500 internationally comparable education indicators.
          These indicators span the entire education cycle from pre-primary to
          tertiary levels, focusing on key areas such as access, progression,
          completion, literacy, teachers, population demographics, and
          educational expenditures.
          <br /> <br />
          EdStats serves as a vital tool for policymakers, researchers, and
          development organisations to monitor educational progress and inform
          evidence-based decisions. The database incorporates learning outcome
          data from international assessments and equity information from
          household surveys. By providing this comprehensive education data,
          EdStats supports efforts to improve educational outcomes globally and
          track progress towards achieving education-related development goals.
        </p>
      </>
    ),
  },
  {
    id: 18,
    question: 'The World Bank, Health Nutrition And Population',
    answer: (
      <>
        <figure className='faqFigure my-5'>
          <Image src={allImages.datafaq17} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Health, Nutrition and Population Statistics (HNP)
          database is a comprehensive resource for global health and demographic
          data developed by the World Bank's Development Economics Data Group
          (DECDG) and Health, Nutrition and Population Global Practice. The
          database includes about 470 indicators covering a wide range of topics
          such as demography, health financing, health system, immunisation,
          infectious diseases, nutrition, population andreproductive health.{' '}
          <br /> <br />
          The Health, Nutrition and Population Statistics (HNP) database serves
          as a vital tool for policymakers, researchers, and development
          organisations to monitor health trends, analyse health systems, and
          inform evidence-based decisions. The database provides crucial
          information on various aspects of global health, including HIV/AIDS,
          malaria, tuberculosis, non-communicable diseases, causes of death,
          surgery, and access to clean water and sanitation.
        </p>
      </>
    ),
  },
];

export const dataToLookFor = [
  {
    id: 1,
    question: 'Indicies',
    answer: (
      <>
        <p>
          An index number is a way of measuring the relative change of a
          composite group of related variables.{' '}
        </p>

        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            Indexes can be really useful to decision makers as they can express
            a multi-dimensional issue in a single number.
          </li>
          <li>
            However, indices can also be misleading and require judgements,
            often subjective, on what indicators matter and how much they matter
            to a particular issue.{' '}
          </li>
          <li>
            Therefore, you should always interrogate the underlying indicators
            and weighting of indicators before you use the index.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Survey Data',
    answer: (
      <>
        <p>
          These are typically numerical datasets compiled and published by
          official government agencies or prominent intergovernmental
          organisations like the World Bank. They are macro-level indicators
          like GDP per capita, the number of bank accounts, or the total value
          of mobile money transactions.
        </p>

        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            Administrative data is useful for understanding big picture trends.
            They are also useful benchmarks when looking at smaller subsections
            of the market or specific themes. For example, if you’re looking at
            the change in how many people transact through a mobile phone, then
            it may be useful to understand how that compares with the change in
            value of mobile money transactions.
          </li>
          <li>
            Administrative data has other key benefits. It can be free to use
            and easy to access and compare across years, other countries or
            regions. It is also less subjective than survey data.
          </li>
          <li>
            Therefore, it is important to understand how the survey data was
            collected and what the sample groups looks like and if it is
            representative.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Administrative Data',
    answer: (
      <>
        <p>
          These are typically numerical datasets compiled and published by
          official government agencies or prominent intergovernmental
          organisations like the World Bank. They are macro-level indicators
          like GDP per capita, the number of bank accounts, or the total value
          of mobile money transactions.
        </p>

        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            Administrative data is useful for understanding big picture trends.
            They are also useful benchmarks when looking at smaller subsections
            of the market or specific theme. For example, if you’re looking at
            the change in how many people transact through a mobile phone, then
            it may be useful to understand how that compares with the change in
            value of mobile money transactions. 
          </li>
          <li>
            Administrative data has other key benefits. It can be free to use
            and easy to access and compare across years, other countries or
            regions. It is also less subjective than survey data.
          </li>
          <li>
            However, different countries and agencies can use different methods
            or definitions for the same indicator which will hinder
            comparability and sometimes reliability of the data.
          </li>
          <li>
            There may also be limitations facing organisations collecting and
            reporting this data which can impinge the accuracy or frequency of
            data collection. Organisations may also use estimates where actual
            data is missing. 
          </li>
          <li>
            Therefore, it is important to understand how this data is collected
            and, if estimates are used, what the methods and assumptions are
            that underpin those estimates.
          </li>
        </ul>
      </>
    ),
  },
];

export const DemographicsData = [
  {
    id: 1,
    question: 'Population Size',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> A large or growing population can put strain on a
            country’s resources and infrastructure. However, it also indicates
            an attractive potential market for financial service providers.
          </li>
          <li>
            <b>Calculation:</b> Total population is based on the de facto
            definition of population, which counts all residents regardless of
            legal status or citizenship.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> Population estimates are usually based on national
            population censuses. However, the World Bank notes that census data
            in developing countries can be outdated or incomplete. Current
            population estimates for developing countries that lack (i) reliable
            recent census data, and (ii) pre- and post-census estimates for
            countries with census data, are provided by the United Nations
            Population Division and other agencies. Where census data is
            outdated, projections are made using assumptions of mortality,
            fertility, and migration by age and sex based on the UN Population
            Division's World Population Prospects database.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Rural population (% of total population)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b>Rural populations are less likely to have access to
            basic infrastructure and services, and are more likely to
            participate in the agriculture sector. Rural communities typically
            have lower population densities and less spending power than urban
            communities. Financial service providers often have to tailor their
            products and distribution models to service this segment
            profitability.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <GeoCalc />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> This measure is approximated as the mid-year non-urban
            population estimate which relies on calculations for total
            population and urban populations. The urban population is calculated
            using World Bank population estimates and urban ratios from the
            United Nations World Urbanisation Prospects.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Population, female (% of total population)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b>Women usually face higher rates of exclusion from
            the formal economy, from public services, and from private services.
            Understanding the share of the population that is female is critical
            to gender-intentional analysis and policy design.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <GeoPop />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Female population:</b> Based on the de facto definition of
            population, which counts all female residents regardless of legal
            status or citizenship.
          </li>
          <li>
            <b>Notes:</b> The World Bank estimates this data based on a weighted
            average and using United Nations Population Division's World
            Population Prospects: 2019 Revision estimates of age/sex
            distributions.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question: 'GDP Per Capita',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview:</b>GDP per capita is an indicator of average standards
            of living, individual income, and a country’s relative economic well
            being. People in countries with a higher GDP per capita are more
            likely to be able to afford to pay for financial services, and more
            likely to demand a wider variety of financial services.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <GeoGDP />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> GDP is the sum of the gross value added by all
            resident producers in the economy plus any product taxes and minus
            any subsidies not included in the value of the products. Population
            estimates are explained in the following metric. Data for this
            indicator is expressed in current U.S. dollars.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 5,
    question: 'Employment in agriculture (% of total employment)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview:</b>The agriculture sector is a critical source of
            employment in Africa. The sector is largely female smallholder
            farmers who are often financially excluded but need financial
            services to improve resilience and expand their operations.
          </li>
          <li>
            <b>Calculation:</b> The metric is a modelled International Labour
            Organization’s (ILO) estimate. Estimates are calculated using
            nationally representative labour force surveys. Other sources such
            as population censuses and nationally reported estimates are used
            when no survey data are available.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The ILO classification of economic activity is based
            on industry as opposed to occupation. The result being that all the
            employees of a firm are jointly classified, regardless of their
            occupation.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const electricityData = [
  {
    id: 1,
    question: 'Access to Electricity (% of population)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Electricity is needed to power devices and run key
            infrastructure of financial institutions’ distribution networks,
            like branches.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <ElectricityCalc />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> The World Bank draws electrification data from various
            sources. This includes data from nationally representative household
            surveys (including national censuses). These are supplemented with
            national surveys such as Demographic and Health Surveys (DHS) and
            Living Standards Measurement Surveys (LSMS) and data from government
            agencies such as ministries of energy and utilities. There are 42
            countries with no data where the weighted regional average was used
            as an estimate.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const literacyData = [
  {
    id: 1,
    question: 'Literacy rate as a % of population',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b>To access financial services independently, people
            need to be able to read, understand and respond to the services
            offered to them. Literacy rates measure the ability of people to
            read and write basic statements.
          </li>

          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <LiteracyCalc />
            </span>
          </li>
          <li>
            <b>Notes:</b> Literacy statistics for most countries cover the
            population ages 15 and older, but some include younger ages or are
            confined to age ranges that tend to inflate literacy rates.
            Generally, literacy also encompasses numeracy, the ability to make
            simple arithmetic calculations. Data on literacy are compiled by the
            UNESCO Institute for Statistics based on national censuses and
            household surveys and, for countries without recent literacy data,
            using the Global Age-Specific Literacy Projection Model (GALP).
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question:
      'Can use a mobile money account without help from anyone, including a mobile money agent (% age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b>Digital Financial Service uptake is impacted by the
            degree to which people are willing and able to use them. This
            indicates the share of the population who are financially and
            digitally literate enough to use digital financial services
            independently.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b> The percentage of respondents who report that
            they can use a mobile money account without help.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> This is a new metric included in the 2021 Findex
            release.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Digital Skills among active population (1-7)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Digital skills are a critical enabler of Digital
            Financial Inclusion. The extent to which an economy is digitally
            skilled and the type of digital skills they possess determine the
            type of products and services which are appropriate for that market.
          </li>
          <li>
            <b>Calculation:</b> The metric is taken from the WEF’s Executive
            Opinion survey: “In your country, to what extent does the active
            population possess sufficient digital skills (e.g. computer skills,
            basic coding, digital reading)? (e.g. computer skills, basic coding,
            digital reading), where 1 = not all and 7 = to a great extent.”
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The Executive Opinion Survey asks business executives
            a variety of questions to capture data that is missing on a global
            scale. The 2019 survey had just shy of 13,000 respondents from 134
            countries. The average response rate varies from a maximum of around
            352 in Angola to a minimum of around 33 in Gabon. A country’s score
            for a question is an average of the responses, where values outside
            of a 90% confidence interval are corrected.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question: '% of adults who are financially literate',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview:</b> An understanding of basic financial concepts is a
            precursor to informed consumer decision making across the financial
            services landscape, including saving, investing and borrowing.
            Financial literacy empowers people with the ability to manage their
            finances.
          </li>
          <li>
            <b>Calculation:</b> A person is considered financially literate when
            they correctly answer at least three out of the four financial
            concepts described below. These concepts are based on Risk
            Diversification, Inflation, Numeracy(Interest) and Compound interest
            respectively and were chosen based on their simplicity.
            <br />
            1. “Suppose you have some money. Is it safer to put your money into
            one business or investment, or to put your money into multiple
            businesses or investments?”
            <br />
            2. “Suppose over the next 10 years the prices of the things you buy
            double. If your income also doubles, will you be able to buy less
            than you can buy today, the same as you can buy today, or more than
            you can buy today? ”
            <br />
            3. “Suppose you need to borrow 100 US dollars. Which is the lower
            amount to pay back: 105 US dollars or 100 US dollars plus three
            percent?”
            <br />
            4. “Suppose you put money in the bank for two years and the bank
            agrees to add 15 percent per year to your account. Will the bank add
            more money to your account the second year than it did the first
            year, or will it add the same amount of money both years?”
            <br />
            5. “Suppose you had 100 US dollars in a savings account and the bank
            adds 10 percent per year to the account. How much money would you
            have in the account after five years if you did not remove any money
            from the account?“
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b>The survey was last conducted in 2014. None of the
            surveyed economies had a financial literacy rate of 100%, with the
            most financialised economies- The United States of America and The
            United Kingdom having rates of 57% and 67% respectively. The poorest
            performing economy was the Republic of Yemen at 13% adults who are
            financially literate.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const identityData = [
  {
    id: 1,
    question: 'Unregistered Population',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This measure looks at the share of the population
            without some proof of legal identity. Verifiable identification is
            often required in customer due diligence processes during customer
            onboarding. Without a required form of identification, a person
            cannot access financial services.
          </li>
          <li>
            <b>Calculation:</b> Total population is based on the de facto
            definition of population, which counts all residents regardless of
            legal status or citizenship.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <UnregisteredCalc />
            </span>
          </li>
          <li>
            <b>Notes:</b> ID4D uses a “cut-off age” in their methodology. This
            data point looks at the unregistered population of and above the
            cut-off age which is either the national age to acquire an ID or the
            voting age. As far as possible, ID4D uses direct administrative data
            for the country’s registered population. When no direct
            administrative data is available, the most recent voter registration
            data is used as a proxy indicator. The values for total population
            (denominator) are drawn from the 2018 population estimates from the
            UN World Population Prospects (2017 edition).
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Digitised ID System',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Digital ID systems can help improve access to
            identity services and verifiable identity by reducing the need for
            physical documentation and streamlining customer due diligence
            processes.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b> This is a binary variable where 1 indicates that
            a country has a digitised ID system and 0 indicates that a country
            does not have a digitised ID system.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> A digitized ID system uses technology for “data
            capture, validation, storage, and transfer; credential management;
            and identity verification and authentication.” This metric is
            derived from a review of government sources where available. This is
            supplemented by country experts, media reports, and research
            reports.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Fingerprint and/or Iris Biometrics Collected',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Biometric systems can verify identity using
            fingerprints, retina or even your voice. These systems are accurate
            and efficient, however can be costly. Biometric systems enable
            identity verification without the need for physical documents.
          </li>
          <li>
            <b>Calculation:</b> This is a binary variable where 1 indicates that
            fingerprint and/or iris biometrics and 0 indicates that fingerprint
            or iris biometrics are not collected.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This metric is derived from a review of government
            sources where available. This is supplemented by country experts,
            media reports, and research reports.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const internetAccessData = [
  {
    id: 1,
    question: 'Access to the Internet',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This measures the percentage of households with
            internet access through either fixed or mobile networks. It
            indicates the ability of individuals to access internet-enabled
            services, like digital financial services. This could be through
            mobile networks, fibre lines, or other internet sources.
          </li>

          <li>
            <div className='flex items-center gap-4'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <InternetCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Notes:</b> This measure relies on household surveys. Due to the
            cost of complexity of these surveys, ITU often employs forecasts and
            assumes that future trends tend to mirror past trends. This number
            could also be inflated: if one member of a household has internet
            access then the entire household is considered to have internet
            access.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: '3G Coverage (% of population)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Mobile network coverage is expanding in Africa and
            providing more communities with reliable access to the internet.
            This indicator measures the percentage of a country’s population
            that live within an area covered by a 3G mobile phone signal. This
            allows people to use internet-enabled mobile services, like digital
            financial services.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <CoverageCalc />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> ITU collects this data from national
            telecommunications operators. For most countries it is aggregated at
            the national level by telecommunication/ICT regulators and
            Ministries. A urban and rural disaggregation is based on some
            notable assumptions and calculations as most countries do not
            collect data on this split. Firstly, it assumes that all urban
            populations are covered by a mobile signal. It then uses World Bank
            population estimates to estimate the rural population with mobile
            coverage by subtracting the urban population estimate from the total
            estimated population with mobile coverage.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question:
      'Data-only mobile-broadband basket (2GB) as a % of monthly GNI per capita',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This metric looks at the minimum cost required for
            a consumer to purchase data that allows access to digital services.
            The UN Broadband Commission set an affordability target of below 2%
            of monthly GNI per capita for entry-level broadband services.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b>{' '}
            <span>
              {' '}
              <MobileCalc />
            </span>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The ITU compiles this data from national and third
            party sources but details rules for data collection to support
            standardisation. For example, the calculation requires a minimum
            broadband connection speed of 256 kbit/s (3G or above). The rules
            are also subject to change. Notably, the calculation changed from
            2021 onward, increasing the bundle threshold from 1.5GB to 2GB
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question: 'Average Mobile Download Speed (index, 0-100)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This measures the ability of a person to
            effectively use online services. The faster the internet speed
            (upload and download), the faster requests and services can be
            delivered. This is measured in Megabytes per Second (Mbps)
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b> Mbps is Normalised using the min-max method. See
            GSMA for more information.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The GSMA Connectivity Index draws their network
            performance data (upload and download speeds, latency) from Ookla’s
            Speedtest Intelligence. Ookla uses crowdsourcing to compile its
            dataset, aggregating performance based on millions of individuals
            taking internet speed tests on the Ookla platform.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const deviceAccessData = [
  {
    id: 3,
    question: 'Mobile cellular subscriptions (per 100 people)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Access to a mobile device is fundamental to
            accessing digital financial services. Mobile cellular subscriptions
            is not a direct measure of device access or ownership but provides
            an indication of the level of mobile connectivity. It measures the
            number of subscriptions to public mobile services that offer voice
            communication. Importantly, the number of subscriptions does not
            equate to the number of users.
          </li>
          <li>
            <div className='flex items-center'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <SubCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> ITU collects this information through surveys aimed at
            collecting administrative data from government agencies and national
            statistics offices. Subscriptions include both postpaid and prepaid.
            It excludes trunked radio, radio-paging machine subscriptions and
            data-only subscriptions. Residential and business subscriptions are
            included.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 1,
    question: 'Own a mobile phone (% age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Mobile devices are a foundational channel for
            accessing digital financial services through USSD, web browsers or
            applications. The success of mobile money highlights the importance
            of mobile devices for financial inclusion in Africa.
          </li>
          <li>
            <b>Calculation:</b> This is the percentage of surveyed respondents
            in that country who report owning a mobile phone.
          </li>

          <li>
            <b>Notes:</b> Prior to the 2021 iteration of the Global Findex
            Database, the most comparable metric was named “Access to a mobile
            phone (% age 15+)”.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question:
      'Reason for not having a mobile money account: do not have their own mobile phone (% without an account, age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Mobile money, and the mobile devices these
            services are accessed through, are the backbone to financial
            inclusion across Africa. This metric shows the extent to which not
            having a mobile phone is a barrier to the uptake of mobile money.
          </li>
          <li className='flex items-center'>
            <b>Calculation:</b> Among respondents who report having no mobile
            money account, the percentage who report not having a mobile money
            account because they do not have their own mobile phone.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This metric was included in the Global Findex Database
            for the first time in 2021.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question:
      'Cost of Cheapest Internet-enabled Device (% of monthly GDP per capita)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This metric looks at the minimum cost required for
            a consumer to purchase a device that allows access to digital
            services. The average consumer in a country with a lower value faces
            lower barriers to accessing devices and the digital financial
            services that these devices enable.
          </li>
          <li>
            <div className='flex items-center gap-4'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <CheapestCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>
          <li>
            <b>Notes:</b> The price is sourced from Tarifica pricing data. It
            looks at the prices of devices sold by mobile operators or
            retailers, excluding the price of second-hand devices or those sold
            in informal markets. GDP per capita is an average measure.
            Interpretation of this metric should consider the income
            distribution of a country.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>World Bank </span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Development Indicators Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const financialServiceData = [
  {
    id: 1,
    question: 'Number of ATMs per 100,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The number of ATMs per 100,000 adults has been
            endorsed by the G20 as one of their financial indicators. G20
            categorises this metric as a measure of access to physical points of
            service. A larger ATM network supports access to cash-in, cash-out
            and other services offered by traditional financial service
            providers such as banks.
          </li>
          <li>
            <div className='flex items-center'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <AtmCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The ATMs of all financial institutions in the
            reporting jurisdiction are included in the total number of ATMs.
            ATMs are defined as electromechanical devices which enable customers
            of financial institutions to withdraw cash, inquire on their
            balances, deposit funds, transfer funds and obtain information on
            their bank accounts through the use of an electronic card issued by
            their financial institution.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund{' '}
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Number of commercial bank branches per 100,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The number of commercial bank branches per 100,000
            adults has been endorsed by the G20 as one of their financial
            indicators. G20 categorises this metric as a measure of access to
            physical points of service.A larger ATM network supports access to a
            wide variety of services offered by traditional financial service
            providers such as banks.
          </li>
          <li>
            <div className='flex items-center'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <BankCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This refers to all financial institutions in-country
            which are not incorporated as subsidiaries and are physically
            separated from the main offices. Branches typically provide a wide
            range of services such as cash withdrawals, account deposits ,
            financial advice, safe deposit box rentals and currency exchange.
            Units without human staff which exclusively provide automated
            services or computer terminals are classified as branches.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund{' '}
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question:
      'Number of registered mobile money agent outlets per 100,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The number of registered mobile money agent
            outlets per 100,000 adults is endorsed by the G20 as one of their
            financial indicators. G20 categorises this metric as a measure of
            access to physical points of service. Agent networks have been
            critical to the success of mobile money by providing a low-cost and
            flexible means of reaching consumers.
          </li>
          <li>
            <div className='flex items-center'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <MobileMoneyCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This metric is inclusive of all mobile money service
            providers that operate within the country. The metric does not
            reveal differences in the density of agents in rural and urban
            areas, which may create differences in access for populations in
            these areas.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund{' '}
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question: 'Mobile money agent outlets: active per 100,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This metric refers to the number of registered
            mobile money agent outlets who are active in the country. Mobile
            money agents are commercially incentivized. Changes in the economics
            of a mobile money network can cause changes in mobile money agent
            participation in the network. This metric should be interpreted in
            conjunction with the number of registered mobile money agents.
          </li>
          <li>
            <div className='flex items-center'>
              <b>Calculation:</b>{' '}
              <span>
                {' '}
                <MoneyAgentCalc />
              </span>
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This metric is inclusive of all mobile money service
            providers that operate within the country. The metric does not
            reveal differences in the density of agents in rural and urban
            areas, which may create differences in access for populations in
            these areas.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund{' '}
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
];

export const availabilityServiceData = [
  {
    id: 1,
    question: 'Number of Mobile Money Products Available',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Mobile money is considered to be a catalytic
            facilitator of digital financial inclusion and financial
            empowerment. The number of mobile money products available in a
            country give an indication of the potential and limitations to
            greater financial inclusion.
          </li>
          <li>
            <b>Calculation:</b> This metric is a count of the available mobile
            money products in a country.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The metric considers 12 different mobile money
            products: domestic P2P transfers; bill payments; P2G payments; G2P
            payments; other bulk payments; airtime top-up; merchant payments;
            international remittances; sending international remittances;
            receiving international remittances; cash-in; cash-out.
          </li>
          <li>
            <b>Sources:</b> <span style={{ color: '#397DC1' }}>GSMA</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Mobile Money Deployment Tracker
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Number of Fintech Startups',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> FinTechs can design and deliver innovative
            financial services and stimulate competition in the financial
            services sector. They can also strengthen the offerings of existing
            financial service providers through partnerships. Innovative
            tech-enabled offerings and enhanced competition can strengthen
            digital financial inclusion.
          </li>
          <li>
            <b>Calculation:</b> This metric is a count of the number of FinTech
            startups in a country. Fintech startups are classified by the sector
            they operate in. A single fintech can operate in multiple sectors.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The inclusion and exclusion of a business is
            undertaken on a case-by-case basis. This includes considering
            whether the business is defined as a start-up and whether financial
            technology is the core operation of the business.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>Disrupt Africa</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              {' '}
              Finnovating For Africa Report
            </span>
          </li>
        </ul>
      </>
    ),
  },
];

export const uptakeData = [
  {
    id: 1,
    question: 'Account (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The proportion of adults in the country who own an
            account is endorsed by the G20 as one of their financial indicators.
            An account with a financial service provider allows consumers to
            safely deposit money and transact digitally.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report having
            an account by themselves or together with someone else at a bank or
            another type of financial institution, or report using a mobile
            money service in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Prior to the 2021 Global Findex, this metric was named
            “Account ownership (% age 15+)”. The G20 financial inclusion
            indicators still subscribe to this naming. This metric should be
            interpreted alongside the metric ‘Active Account (% age 15+)’.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Active Account (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The proportion of adults in the country with an
            active account is endorsed by the G20 as one of their financial
            indicators. This metric can reveal whether account penetration
            results in benefits for consumers - consumers not using their
            accounts may stop doing so due to costs, a lack of perceived value,
            or some other barrier.
          </li>
          <li>
            <b>Calculation:</b> The percentage of adults who report making at
            least one deposit or withdrawal from their account in the past 12
            months. This activity could take place using a mobile money service,
            a bank or an account at another type of financial institution.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This metric should be interpreted alongside the metric
            ‘Account (% age 15+)’.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Mobile Money Account (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Mobile money is defined by the FAS as a
            pay-as-you-go digital medium of exchange and store of value. A
            mobile money account is a critical entry-point for digital financial
            inclusion in Africa by providing access to transactional and
            deposit-holding services. This type of financial service is offered
            through mobile network operators or other partners.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report
            personally using a mobile money service to make payments, buy
            things, or to send or receive money in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The metric includes respondents who reported
            personally using services included in the GSM Association’s Mobile
            Money for the Unbanked (GSMA MMU) database to pay bills or to send
            or receive money in the past year. The data also include an
            additional 2 percent of respondents in 2021 who reported receiving
            wages, government transfers, a public sector pension, or payments
            for agricultural products through a mobile phone in the past year.
            Unlike the definition of having an account at a financial
            institution, the definition of mobile money account does not include
            the payment of utility bills or school fees through a mobile phone
            because the phrasing of the possible answers create ambiguity about
            whether those payments were made using a mobile money account or an
            over-the-counter service.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question:
      'SME Deposit Accounts (As a % of Non-financial Corporation Borrowers)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Small and Medium Enterprises (SMEs) are a key
            source of economic activity in Africa. Financial services can
            strengthen the productivity, resilience and competitiveness of SMEs
            which can stimulate economic growth and employment. This metric
            measures the proportion of deposit accounts owned by SMEs.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b>
              <SMEDepoCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> SMEs are defined according to the local context. Where
            no local definition exists, the definition by the International
            Financial Corporation (IFC) is used. Interpretation of this metric
            should consider differences in the definition of SMEs, differences
            in the size of the SME sectors between countries. Deposit accounts
            are the total number of checking, demand, saving, and time deposit
            accounts, owned by resident non-financial corporations and
            individuals in the household sector.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 5,
    question:
      'SME Loan Accounts (As a % of Non-financial Corporation Borrowers)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> SMEs with access to credit are more likely to
            withstand economic downturns and invest in growing their operations.
            This metric measures the proportion of loan accounts owned by SMEs.
            Loan accounts in this context include non-financial corporations
            (public and private) as well as individuals who have obtained credit
            from the reporting institutions.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b>
              <SMELoanCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> SMEs are defined according to the local context. Where
            no local definition exists, the definition by the International
            Financial Corporation (IFC) is employed. Interpretation of this
            metric should consider differences in the definition of SMEs,
            differences in the size of the SME sectors between countries.
            Overdraft accounts are included as a loan account.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
];

export const finServData = [
  {
    id: 1,
    question: 'Mobile Money Transactions Per 100,000 Adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This metric indicates the volume of mobile money
            transactions conducted in a country and makes this comparable with
            other countries by rebasing it using the population. Higher values
            could be driven by greater uptake of mobile money, a greater
            intensity of mobile money use, or a combination of the two. The
            metric has been endorsed by the G20 as one of their financial
            indicators.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b>
              <MobileTransCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Mobile money is defined as financial payments or
            transfers to a third party using a mobile money account via a mobile
            phone, including P2P transfers, bill payments, merchant payments and
            international remittances. Traditional banking products delivered
            through a mobile phone are not included in this metric. The FAS
            defines adults as individuals 15 years or older.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund
            </span>{' '}
            ●{' '}
            <span style={{ color: '#397DC1' }}> Financial Access Survey </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 2,
    question: 'Value of Mobile Money Transactions (% of GDP)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> This metric indicates the value of mobile money
            transactions conducted in a country and makes this comparable with
            other countries by rebasing it using national GDP. Higher values
            could be driven by greater uptake of mobile money, a greater
            intensity of mobile money use, or a combination of the two.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b>
              <ValCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Mobile money is defined as financial payments or
            transfers to a third party using a mobile money account via a mobile
            phone, including P2P transfers, bill payments, merchant payments and
            international remittances. Traditional banking products delivered
            through a mobile phone are not included in this metric. The FAS
            defines adults as individuals 15 years or older.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 3,
    question: 'Saved Any Money (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Savings provide consumers with finances that can
            be accessed to pursue economic opportunities or overcome economic
            hardship. This metric indicates the addressable market for digital
            products targeted at people saving money.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report
            personally saving or setting aside any money for any reason and
            using any mode of saving in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Prior to the 2021 iteration of the Global Findex
            Database, this metric was named “Saved any money in the past year(%
            age 15+)”
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 4,
    question: 'Saved at a financial institution (% age15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Savings provide consumers with finances that can
            be accessed to pursue economic opportunities or overcome economic
            hardship. This metric indicates the serviceable market for digital
            products targeted at people saving money. Saving at financial
            institutions can be safer than saving in cash, and can provide
            consumers with interest. The proportion of adults who saved their
            money at financial institutions is endorsed by the G20 as one of
            their financial indicators. G20 categorises this metric as a measure
            of the usage of financial services.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report saving
            or setting aside any money at a bank or another type of financial
            institution in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b>
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 5,
    question:
      'Saved at a financial institution or using a mobile money account (% age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> A notable proportion of households in Africa do
            not use traditional financial institutions which can make it
            difficult to save or borrow to manage shocks and prepare for the
            future. Given the prolific uptake of mobile money, this can be an
            important channel for individuals to save and, in some cases, earn
            interest. This metric shows the level of saving through formal
            channels.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report saving
            or setting aside any money at a bank or another type of financial
            institution or using a mobile money account to save in the past
            year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This is a new metric included in the 2021 data
            release. Previously the Findex did not account for saving by using a
            mobile money account.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 6,
    question: 'Number of life insurance policies per 1,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Consumers may demand a wider variety of financial
            products as economies mature and financial inclusion deepens. This
            metric refers to insurance policies whose payment is contingent upon
            the death of the insured or maturity of the investment in the case
            of endowment insurance. This metric indicates the maturity of
            financial inclusion in a country.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b> <InsuranceCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Life insurance policies include underwriting
            annuities, investment and risk products (e.g. whole life insurance
            or unit-linked insurance), and personal accident policies
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 7,
    question: 'Number of non-life insurance policies per 1,000 adults',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Consumers may demand a wider variety of financial
            products as economies mature and financial inclusion deepens. This
            metric refers to insurance policies which cover the insured against
            various types of loss or damage. This metric indicates the maturity
            of financial inclusion in a country.
          </li>
          <li>
            <div className='flex items-center gap-3'>
              <b>Calculation:</b> <NumPolicyCalc />
            </div>
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Loss or damage suffered by the insured may be due to
            accidents, fires, property loss and health-related expenses among
            many others.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>
              International Monetary Fund
            </span>{' '}
            ● <span style={{ color: '#397DC1' }}> Financial Access Survey</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 7,
    question: 'Made or Received A Digital Payment (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Payments is a foundational financial service and
            area where digitisation has led to significant value for consumers
            as highlighted by the success of the mobile money ecosystem. This
            metric indicates the penetration of digital financial services
            within the country's adult population and is the key metric for
            evaluating the usage of digital financial services.
          </li>
          <li>
            <b>Calculation:</b> This measures the percentage of respondents who
            report using: mobile money, a debit or credit card, or a mobile
            phone to make a payment; the internet to pay bills or to buy
            something online or in a store in the past year; paying bills,
            sending or receiving remittances, receiving payments for
            agricultural products; receiving government transfers, receiving
            wages, or receiving a public sector pension directly from or into a
            financial institution account or through a mobile money account. A
            payment must have been conducted in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Prior to the 2021 iteration of the Global Findex, this
            metric was named “Made or received digital payments in the past year
            (% age 15+)”. The country profiles of this site disaggregates this
            metric by gender, and income.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 8,
    question:
      'Received Government Payments: Through A [Channel] (% Payment Recipients, Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The number of people that receive a government
            payment through mobile phone gives an indication of the
            sophistication of the government's digital finance systems.
          </li>
          <li>
            <b>Calculation:</b> Survey respondents who report personally
            receiving payments from the government (government transfers, public
            sector pension, or public sector wages) in the past year. This
            includes payments for wages for public sector employees, social
            security.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The country analysis section of this platform
            disaggregates this metric by gender, geography and age. In addition,
            the method through which the government payment was made is
            indicated. This includes through a mobile phone, into an account, in
            cash only, to a card and into a financial institution account.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 9,
    question:
      'Received Payments for Agricultural Products: Through A [Channel] (% Payment Recipients, Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The agricultural sector is core to Africa’s
            economy and the livelihoods of the majority of Africans. The
            adoption of digital financial services in the agricultural sector
            would have a significant impact on inclusion in Africa. The title of
            this metric is templatized where [channel] indicates which channel
            was used when receiving payments for an agricultural product - cash
            only, to an account, through a mobile phone, into a financial
            institution account and into an account. These are each different
            metrics in the source data. This indicates whether digital payments
            are more or less common in the agricultural sector.
          </li>
          <li>
            <b>Calculation:</b> Among respondents who report personally
            receiving money from any source for the sale of agricultural
            products, crops, produce, or livestock in the past year, the
            percentage who report receiving this money through a mobile phone.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The metric is an indicator of the payment channel
            preferences of people making payments for agricultural products. It
            does not reveal how these preferences may differ for lower and high
            value payments, or different consumer segments.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 10,
    question:
      'Sent or received domestic remittances: through a [channel] (% of senders and recipients, age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Remittances are a critical source of income for
            many people in low income countries. Greater inclusion in digital
            financial services can improve the speed, ease and cost of
            remittances. The title of this metric is templatized where [channel]
            indicates which channel was used when sending or receiving domestic
            remittances - money transfer service, an account, in person and in
            cash only and delivered in person and in cash only. These are each
            different metrics in the source data. This indicates preferences for
            digital and other channels used in domestic remittances.
          </li>
          <li>
            <b>Calculation:</b> The percentage of adult survey respondents who
            report personally sending or receiving any money to relatives or
            friends living in the same country, in a different area to
            themselves.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The metric is an indicator of the payment channel
            preferences for people sending remittances. It does not reveal how
            these preferences may differ for lower and high value payments, or
            different consumer segments.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 11,
    question: 'Borrowed any money (% age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Credit provides consumers with access to resources
            that allow them to pursue economic opportunities and overcome
            economic hardships. Consumers can access credit from informal and
            formal sources. This metric indicates the demand for credit that is
            being met by formal or informal sources.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report
            borrowing any money (by themselves or together with someone else)
            for any reason and from any source in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> Prior to the 2021 iteration of the Global Findex
            Database, this metric was named “Borrowed any money in the past
            year(% age 15+)”
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 12,
    question: 'Borrowed from a Financial Institution (% Age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Credit provides consumers with access to resources
            that allow them to pursue economic opportunities and overcome
            economic hardships. Credit from the formal sector is often cheaper
            and provides consumers with greater protection and recourse. This
            metric indicates the demand for credit that is being met by formal
            sources. These consumers could have their credit demands delivered
            by formal sources through digital channels.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report
            borrowing any money from a bank or another type of financial
            institution or using a credit card in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b>
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 13,
    question:
      'Borrowed any money from a formal financial institution or using a mobile money account (% age 15+)',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> A notable proportion of households in Africa do
            not use traditional financial institutions which can make it
            difficult to save or borrow to manage shocks and prepare for the
            future. Given the prolific uptake of mobile money, this can be an
            important channel for individuals to borrow money. This metric shows
            the level of borrowing through formal channels.
          </li>
          <li>
            <b>Calculation:</b> The percentage of respondents who report
            borrowing any money from a bank or another type of financial
            institution, or using a credit card, or using a mobile money account
            in the past year.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This is a new metric included in the 2021 data
            release. Previously the Findex did not account for borrowing through
            a mobile money account.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}> Global Findex Database</span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 14,
    question: 'Data Protection',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Consumers using digital financial services often
            have to provide personal information. They also create transactional
            data that indicates their financial well being and behaviour. This
            is sensitive information that could be misused. Data protection
            legislation prevents the misuse of this data and empowers consumers
            with rights over their data.
          </li>
          <li>
            <b>Calculation:</b> This information is compiled by the World Bank
            Group for the purpose of the platform. A country is registered as
            having Data Protection regulation where they have laws and
            regulations which are relevant to the security and transmission of
            data.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This data is current to July 2021.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              The Global Fintech-Enabling Regulations Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 15,
    question: 'Eligibility Of Non-banks To Offer E-money/Mobile Money Services',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Regulation that allows non-banks to offer
            e-money/mobile money services can stimulate competition and
            innovation in financial services. This is significant as non-banks
            are catalytic to digital financial inclusion.
          </li>
          <li>
            <b>Calculation:</b> The GSMA uses the following criteria to arrive
            at an index score: <br />
            1. A score of 0 is given where Non-banks including MNOs are not
            eligible to issue e-money/offer mobile money services at all
            <br /> 2. A score of 20 is given where Non-banks are eligible to
            issue e-money/ mobile money(MM) services, but MNOs are prohibited
            from doing so. Alternatively MNOs are eligible to provide MM
            services, but no other non-bank is
            <br />
            3. A score of 40 is given where Non-banks (including MNOs) are NOT
            eligible to issue e-money/ mobile money services EXCEPT by acquiring
            or establishing a lower-tiered prudentially regulated institution
            where the MNO owns the customer relationship with the mobile money
            account holders
            <br />
            4. A score of 60 is given where Non-banks (including MNOs) are NOT
            eligible to issue e-money directly or obtain regulatory
            authorisation to offer mobile money services EXCEPT in
            partnership/in conjunction with a prudentially regulated institution
            or MNO who owns the customer relationship with the mobile money
            account holders.
            <br />
            5. A score of 100 is given where Non-banks (including MNOs) are
            eligible to issue e-money/ mobile money services directly or through
            a subsidiary (which is proportionately regulated), with the
            involvement of a bank or similar institution as custodian of
            customer funds.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The Eligibility of non-banks to offer e-money/mobile
            money services is weighted 40% in the broader Authorisation
            dimension of the Mobile Money Regulatory Index.
          </li>
          <li>
            <b>Sources:</b> <span style={{ color: '#397DC1' }}>GSMA</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Mobile Money Regulatory Index
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 16,
    question: 'KYC Requirements',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Know-Your-Customer (KYC) requirements are
            important to the integrity of the financial system. They are the
            processes that verify and validate who the customer is. These
            processes help prevent financial crimes like money laundering. On
            the other hand, KYC requirements can often prevent marginalised
            groups from accessing financial services like in a case where an
            individual doesn’t have sufficient identification. Flexible KYC
            requirements based on client risk are desirable.
          </li>
          <li>
            <b>Calculation:</b> The GSMA uses the following criteria to arrive
            at an index score: <br />
            1. A score of 0 is given where requirements for verification of
            information extend beyond a form of identification and a mobile
            number
            <br />
            2. A score of 30 is given where anonymous or unregistered accounts
            are permitted
            <br />
            3. A score of 80 is given where an ID and/or mobile number must be
            presented; any additional requested information need not be verified
            <br /> 4. A score of 100 is given where the regulation allows
            operators flexibility in setting the minimum KYC requirements,
            subject to some regulatory review or approval or according to
            regulations providing risk-based KYC tiers
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The KYC Requirements indicator is weighted 6% in the
            overall Mobile Money Regulatory Index and is part of a broader KYC
            dimension.
          </li>
          <li>
            <b>Sources:</b> <span style={{ color: '#397DC1' }}>GSMA</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Mobile Money Regulatory Index
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 17,
    question: 'Cybersecurity Regulation',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> While digital payments are driving financial
            inclusion across the continent, it is opening up the opportunity for
            cybercrime. Those with lower levels of digital literacy are more
            susceptible.
          </li>
          <li>
            <b>Calculation:</b> This information is compiled by the World Bank
            Group for the purpose of the platform and monitors the existence of
            regulations or rules related to cyber-security. This may include
            legal acts related to cybercrime, regulations against money
            laundering or even national strategies for securing cyberspace.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> This data is current to July 2021.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              The Global Fintech-Enabling Regulations Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 18,
    question: 'Financial Inclusion Strategy',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> A financial inclusion strategy demonstrates
            intentionality toward meeting financial inclusion targets,
            increasing access and improving quality of financial services
            particularly for underbanked groups.
          </li>
          <li>
            <b>Calculation:</b> The GSMA uses criteria to arrive at an index
            score. The criteria are as follows:
            <br />
            1. 50 points are awarded if the country has or has had in place a
            written national financial inclusion policy/strategy.
            <br /> 2. A further 25 points are awarded if the written national
            financial inclusion/policy has or has had at some point a specific
            mobile element.
            <br /> 3. A further 25 points are awarded if the written national
            financial inclusion/policy has or has had at some point targets to
            address the gender gap. If the gender gap in financial access is
            less than 9%, according to World Bank Findex survey data, the points
            are awarded.
            <br /> 4. If a country has no written financial inclusion
            policy/strategy but more than 95% of the adult population has an
            account (according to World Bank Findex survey data), 100 points are
            awarded.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> The Financial Inclusion Strategy indicator is weighted
            1% in the overall Mobile Money Regulatory Index.
          </li>
          <li>
            <b>Sources:</b> <span style={{ color: '#397DC1' }}>GSMA</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              Mobile Money Regulatory Index
            </span>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 19,
    question: 'Retail CBDC Research and Feasibility',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> Central Bank Digital Currencies (CBDC) could
            improve digital financial inclusion by providing consumers with a
            digital equivalent to cash at no cost and with few barriers to
            access. A retail CBDC could strengthen the payments ecosystem by
            increasing the speed, convenience and affordability of domestic
            payments and international remittances. African countries are at
            different stages of using or exploring the feasibility of a CBDC.
            This metric indicates what stage a country is in.
          </li>
          <li>
            <b>Calculation:</b> This information is compiled by the World Bank
            Fintech Coordination Group. A country is classified as: ‘No
            Legislation’ (i.e. inactive); research; pilot; development, and;
            launch.
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> 34 countries in Sub-Saharan Africa are not engaged in
            understanding the feasibility of them as of July 2021.
          </li>
          <li>
            <b>Sources:</b> Atlantic Council Central Bank Digital Currency
            Tracker
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 20,
    question: 'Innovation Facilitators',
    answer: (
      <>
        <ul className='list-disc pl-5 space-y-4 mt-3'>
          <li>
            <b>Overview: </b> The rapid pace of innovation in financial service
            can result in a gap between the appropriateness of financial service
            regulation and products and services in the market. Regulation that
            does not facilitate innovation could stifle access and financial
            inclusion. This metric identifies whether a country hosts
            ‘Innovation Facilitators’. These facilitators can be used by
            regulators to assess the appropriateness of their regulatory
            framework by supporting and observing fintech innovators in a
            controlled environment.
          </li>
          <li>
            <b>Calculation:</b> This information is compiled by the World Bank
            Fintech Coordination Group. The platform accounts for three main
            types of innovation facilitators: innovation hubs; regulatory
            sandboxes, and; regulatory accelerators (or Regtech labs).
          </li>
          <li>
            <b>Country Availability:</b> 22 (50%)
          </li>

          <li>
            <b>Notes:</b> As of July 2021, nine Sub-Saharan African countries
            have innovation facilitators.
          </li>
          <li>
            <b>Sources:</b>{' '}
            <span style={{ color: '#397DC1' }}>The World Bank</span> ●{' '}
            <span style={{ color: '#397DC1' }}>
              The Global Fintech-Enabling Regulations Database
            </span>
          </li>
        </ul>
      </>
    ),
  },
];
