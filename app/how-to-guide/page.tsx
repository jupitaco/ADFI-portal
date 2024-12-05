import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function page() {
  return (
    <main className='mt-24 text-pryColor'>
      <section className='  flex flex-wrap justify-between gap-3 items-center bg-grayish-100'>
        <article className='w-full lg:w-6/12 space-y-5 pl-20'>
          <h2 className='text-2xl lg:text-5xl text-pryColor font-semibold'>
            How-to guide
          </h2>
          <p>
            This guide will help you effectively use the ADFI Data Portal to
            explore indicators related to digital financial inclusion in Africa.
            It covers essential features, provides step-by-step instructions,
            and offers tips for making the most of the portal.
          </p>
        </article>
        <figure className='flex-1'>
          <Image src={allImages.guideHero} alt='' className='!w-full !h-full' />
        </figure>
      </section>

      <section className='container py-10  '>
        <h5 className='text-xl font-medium text-pryColor'>Page guide</h5>
        <div className='space-x-2 my-5'>
          <Link
            href='#Getstarted'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Get Started
          </Link>
          <Link
            href='#Features'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Key features
          </Link>

          <Link
            href='#Search'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Search Bar
          </Link>
          <Link
            href='#Countries'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Countries and regions
          </Link>
          <Link
            href='#Indicators'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Indicators
          </Link>
          <Link
            href='#Analysis'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Comparative analysis
          </Link>
          <Link
            href='#Charts'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Charts
          </Link>
          <Link
            href='#Downloading'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Downloading
          </Link>
          <Link
            href='#Sharing'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Sharing
          </Link>
        </div>
        <hr className='text-grayish-150' />

        <article id='Getstarted' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Getting started
          </h3>
          <ul className='list-disc pl-5 space-y-3 mt-5'>
            <li>
              Access the Portal: Visit [Portal URL] to begin your exploration.
            </li>
            <li>
              Familiarise Yourself: Take a moment to review the portal's layout
              and navigation options.
            </li>
          </ul>
        </article>

        <article id='Features' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Key features and how to use them
          </h3>
          <ul className=' list-decimal pl-5 space-y-3 mt-5'>
            <li>Search bar </li>
            <li>Countries and regions</li>
            <li>Indicators</li>
            <li>Comparative analysis</li>
            <li>Charts</li>
            <li>Downloading</li>
            <li>Sharing</li>
          </ul>
        </article>

        <article id='Search' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Search Bar
          </h3>
          <p>
            The quickest way to find data is by using the search bar at the top
            of the Data Portal homepage. You can search for specific indicators,
            countries or regions, or topics. As you type, the search bar will
            suggest matching results - select one to view the relevant data
            immediately.
          </p>

          <figure className='w-8/12 mx-auto my-5'>
            <Image src={allImages.search} alt='' />
          </figure>

          <ul className=' list-disc pl-5 space-y-3 mt-5'>
             
            <li>
              Note: Only one indicator can be displayed at a time. However, you
              can add multiple countries for comparison.{' '}
            </li>
            <li>
              Reset: Click the exit icon next to the search box to clear your
              search and start fresh.
            </li>
            <li>
              Example: Search for "mobile money regulatory" to view the relevant
              data
            </li>
          </ul>
        </article>

        <article id='Countries' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Countries and regions
          </h3>
          <p>
            The country and regions list feature allows you to explore data for
            individual African countries and regions, offering insights into
            financial inclusion, digital access, and other metrics. You can
            easily access country-specific and regional data and visualisations.
          </p>
          <p className='mt-3'>How to use the country list:</p>
          <ul className=' list-disc pl-5 space-y-3 mt-1'>
            <li>
              Navigate to the Countries and Regions tab from the homepage or top
              menu.
            </li>
            <li>
              Browse the alphabetical list or use the search bar to find a
              specific country or region.
            </li>
            <li>
              Select a country to view its profile, including key indicators,
              datasets, and visualisations.
            </li>
            <li>
              Filter data by choosing different indicators or adjusting the time
              period.
            </li>
            <li>
              Additional Resources: Some country or region pages may offer
              downloadable reports or case studies.
            </li>
          </ul>
        </article>

        <article id='Indicators' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Indicators
          </h3>
          <ul className='my-5 flex items-center gap-2 text-xs'>
            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              Socio-Economic Overview
            </li>
            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              Digital Infrastructure
            </li>

            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              Financial Inclusion
            </li>
            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              Payments
            </li>
            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              Policy & Regulations
            </li>
            <li className='border border-grayish-200 bg-grayish-150 p-2'>
              MSME Development
            </li>
          </ul>
          <p>
            ADFI provides a wide range of indicators to track digital financial
            inclusion and other socio-economic factors across Africa.The
            indicators list allows users to focus on a specific metric or trend,
            and view its data across all available countries or regions.
          </p>
          <p className='mt-3'> How to use the indicators list:</p>
          <ul className=' list-disc pl-5 space-y-3 mt-1'>
            <li>Click on the Indicators tab from the homepage or top menu.</li>
            <li>
              Scroll through the alphabetical list or use the search function to
              find an indicator.
            </li>
            <li>Indicators are grouped by category for quicker navigation.</li>
            <li>
              Select an indicator to view corresponding data across various
              countries.
            </li>
            <li>
              Use filters to adjust the time range or countries displayed.
            </li>
          </ul>
        </article>

        <article id='Analysis' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Comparative analysis
          </h3>
          <p>
            The comparative analysis feature allows you to compare data from
            multiple countries and regions side-by-side, making it easier to
            identify trends and contrasts.
          </p>

          <figure className='w-8/12 mx-auto my-5'>
            <Image src={allImages.guidechart1} alt='' />
          </figure>

          <p className='mt-3'>How to conduct a comparative analysis:</p>

          <ul className=' list-disc pl-5 space-y-3 mt-5'>
            <li>
              Start by selecting Countries and Regions in the search bar on the
              homepage.
            </li>
            <li>
              Next, choose an indicator to compare (e.g., mobile data
              affordability, account ownership).
            </li>
            <li>
              The portal will generate comparison charts or tables
              automatically.
            </li>
            <li>
              Customise your comparison by adjusting the time range, chart type
              (e.g., bar or line charts), or filtering by country or region.
            </li>
            <li>
              You can also achieve this analysis by searching the indicator
              first, then searching and adding countries or regions.
            </li>
          </ul>
        </article>

        <article id='Charts' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Charts
          </h3>
          <p>
            Charts provide an interactive and visual representation of the data,
            helping users quickly understand patterns, trends, and relationships
            between variables.
          </p>

          <figure className='w-8/12 mx-auto my-5'>
            <Image src={allImages.guidechart2} alt='' />
          </figure>

          <p className='mt-3'>How to view and customize charts:</p>

          <ul className=' list-disc pl-5 space-y-3 mt-5'>
            <li>
              Each country or indicator page automatically generates relevant
              charts.
            </li>

            <li>
              Hover over data points for specific values, zoom in, or adjust
              axes for deeper analysis.
            </li>

            <li>
              Customise by selecting or deselecting specific countries,
              indicators, or time periods.
            </li>
            <li>Use filters to focus on the most relevant data.</li>
            <li>
              Download or share charts using the options provided for each
              chart.
            </li>
          </ul>
        </article>
        <article id='Downloads' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Downloads
          </h3>
          <p>
            You can download datasets or charts for offline use, making it easy
            to integrate data into reports or presentations.
          </p>

          <figure className='w-8/12 mx-auto my-5'>
            <Image src={allImages.Download} alt='' />
          </figure>

          <p className='mt-3'>How to download data or charts:</p>

          <ul className=' list-disc pl-5 space-y-3 mt-5'>
            <li>
              On any country or indicator page, locate the download options next
              to the datasets or charts.
            </li>

            <li>
              Download raw data in formats like CSV, XML, or Excel for detailed
              analysis.
            </li>
            <li>
              Save visualisations as PDFs or PNGs for use in presentations or
              documents.
            </li>
          </ul>
        </article>
        <article id='Sharing' className='mt-10'>
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold mb-2'>
            Sharing
          </h3>
          <p>
            Sharing visual insights is simple, whether you want to embed charts
            on a website or share links to dynamic data.
          </p>

          <figure className='w-8/12 mx-auto my-5'>
            <Image src={allImages.guidechart3} alt='' />
          </figure>

          <p className='mt-3'>How to share charts:</p>

          <ul className=' list-disc pl-5 space-y-3 mt-5'>
            <li>
              Find the chart you want to share, and click the Share button at
              the top right corner.
            </li>
            <li>
              To embed the chart, copy the HTML code generated and paste it into
              your site or blog.
            </li>
            <li>
              For sharing a direct link, click Copy Link and share it via email
              or social media.
            </li>
            <li>
              Dynamic Updates: Embedded charts automatically update as new data
              becomes available.
            </li>

            <li></li>
          </ul>
        </article>
      </section>
    </main>
  );
}
