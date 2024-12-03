import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import formula from '@/public/images/formula.png';
import { IndexCal } from '@/public/svgs/Exportsvgs';

export const sourceDBData = [
  {
    id: 1,
    question: 'The World Bank, Global Findex Database',
    answer: (
      <>
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
    id: 3,
    question: 'The World Bank, Development Indicators Database',
    answer: (
      <>
        <figure className='w-4/12 mx-auto my-5'>
          <Image src={allImages.datafaq3} alt='' />
        </figure>
        <p className='mt-10'>
          The WorldWord Bank has been annually compiling the World Development
          Indicators (WDI) for over 50 years. The WDI database consists of 1,600
          internationally comparable indicators for 217 economies. The WDI
          database has a focus on global development and poverty alleviation.
          The indicators are organised across six thematic areas ranging from
          “Poverty and Inequality” to “Global Links”. <br /> <br />
          The WDI collaborates with regions of the World Bank Group in over 170
          countries, Global Practices and 49 external partners to ensure that
          the indicators are not only robust, but that they also span over
          approximately all the countries on Earth. For example, the WDI
          leverages the United Nations Population Division’s World Population
          Prospects (WPP) as well as Census reports and other publications from
          national statistical offices (NSOs) for African population estimates.
          Labour and Employment estimates are compiled using statistics from the
          International Labour Organization (ILO) ILOSTAT database and
          indicators that are labelled as ILO-modelled are supplemented by the
          population censuses, establishment censuses, and administrative
          records of the World Bank.
        </p>
      </>
    ),
  },
  {
    id: 4,
    question: 'The World Economic Forum, Global Competitiveness Index',
    answer: (
      <>
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
    question: 'The World Bank, Jobs',
    answer: (
      <>
        <figure className='w-4/12 mx-auto my-5'>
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
          The Global Jobs Indicators Database serves as a vital tool for
          policymakers, researchers, and development organisations to analyse
          labour market trends and inform evidence-based decisions. By providing
          standardised and comparable indicators across countries, JOIN supports
          efforts to understand employment challenges, design effective job
          creation strategies, and monitor progress towards achieving
          employment-related development goals. The database's comprehensive
          coverage of labour market aspects enables in-depth analysis of
          workforce dynamics and contributes to the World Bank's mission of
          promoting sustainable economic growth and poverty reduction through
          improved employment opportunities.
        </p>
      </>
    ),
  },
  {
    id: 11,
    question: 'The World Bank, Poverty And Inequality Platform',
    answer: (
      <>
        <figure className='w-4/12 mx-auto my-5'>
          <Image src={allImages.datafaq10} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Poverty and Inequality Platform (PIP) is a
          comprehensive interactive tool for accessing global poverty and
          inequality data. Developed and maintained by the World Bank
          Development Data and Research Groups in collaboration with the Poverty
          and Equity Global Practice, PIP provides regional and global poverty
          estimates dating back to 1981. The platform draws on income or
          detailed consumption data from over 2,000 household surveys across 168
          countries, with the 2019 estimates based on surveys of more than 2
          million randomly sampled households.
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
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
        <figure className='w-4/12 mx-auto my-5'>
          <Image src={allImages.datafaq17} alt='' />
        </figure>
        <p className='mt-10'>
          The World Bank's Health, Nutrition and Population Statistics (HNP)
          database, also known as HealthStats, is a comprehensive resource for
          global health and demographic data. Developed by the World Bank's
          Health, Nutrition and Population Global Practice and the Development
          Economics Data Group (DECDG), HealthStats includes over 250 indicators
          covering a wide range of topics such as health financing,
          immunisation, infectious diseases, nutrition, reproductive health, and
          population projections.
          <br /> <br />
          HealthStats serves as a vital tool for policymakers, researchers, and
          development organisations to monitor health trends, analyse health
          systems, and inform evidence-based decisions. The database provides
          crucial information on various aspects of global health, including
          HIV/AIDS, malaria, tuberculosis, non-communicable diseases, causes of
          death, and access to clean water and sanitation.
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
            However, different countries and agencies can use different methods
            or definitions for the same indicator which will hinder
            comparability and sometimes the reliability of the data.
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
