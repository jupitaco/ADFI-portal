import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import styles from './overview.module.scss';
import Link from 'next/link';
import AccordionComponent from '@/components/ui/AccordionComponent';
import { dataToLookFor, sourceDBData } from '@/lib/constants';

export default function page() {
  return (
    <main className={`${styles.overview} mt-24`}>
      <section className='  flex flex-wrap justify-between gap-3 items-center bg-grayish-100'>
        <article className='w-full lg:w-6/12 space-y-5 pl-20'>
          <h2 className='text-2xl lg:text-5xl text-pryColor font-semibold'>
            DFI Data Overview
          </h2>
          <p>
            We unpack the challenges with DFI data on the continent, explain
            where to find and how to use different databases and DFI indicators.{' '}
            <br /> <br />
            Explore to learn more about where to find important Digital
            Financial Inclusion data, how to use and interpret it appropriately.
            We also unpack some of the critical challenges related to Digital
            Financial Inclusion data across the continent.
          </p>
        </article>
        <figure className='flex-1'>
          <Image
            src={allImages.overviewHero}
            alt=''
            className='!w-full !h-full'
          />
        </figure>
      </section>

      <section className='container py-10  '>
        <h5 className='text-xl font-medium text-pryColor'>Page guide</h5>
        <div className='space-x-2 my-5'>
          <Link
            href='#digital'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            The Challenges of Digital Financial Inclusion Data in Africa
          </Link>
          <Link
            href='#data'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Data: What to Look For
          </Link>
          <Link
            href='#Source-Databases'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Source Databases
          </Link>
        </div>
        <hr className='text-grayish-150' />

        <article
          id='digital'
          className='flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            The Challenges of Digital Financial Inclusion Data in Africa
          </h3>

          <p>
            Reliable, timely and comparable data is key for evidence-based
            decision making. Yet, data across the continent is disparate,
            incomplete and often outdated. This compromises the ability to
            pinpoint barriers to DFI and design targeted solutions. Reaching the
            most excluded and providing access to quality services requires DFI
            stakeholders to invest in data gathering, and standardise what data
            is collected and how it is collected. We see three critical data
            challenges that require collective action to address:
          </p>

          <ul className='list-disc pl-5 space-y-4 mt-8'>
            <li>
              <b> Availability:</b> For some African countries, there is very
              limited data that is collected and available. Francophone Africa
              and smaller, low-income nations tend to have less data available.
            </li>
            <li>
              <b>Timeliness: </b>Often the available data is outdated,
              particularly where there are limited resources to run regular
              surveys.
            </li>
            <li>
              <b>Standardisation:</b> There are a variety of funders that
              commission data. These funders and country statistical offices
              will sometimes use different methodologies, causing a lack of
              standardisation.
            </li>
          </ul>

          <p>
            These challenges limit how comparable DFI data is across the
            continent. Comparability is a really important driver in decision
            making as it provides context. For example, if we want to understand
            levels of uptake of financial services, we might look at
            neighbouring countries, a regional average or countries of a similar
            income group. But if the time periods for two different countries
            are not the same or if the data is collected in a different way,
            then the comparison may not be robust or insightful.
          </p>
        </article>

        <article
          id='data'
          className='flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Data: What To Look For
          </h3>
          <p>
            There are also trade-offs between the types of data you use. This
            site uses three main types of data sources: Indices, Survey Data and
            Administrative Data.
          </p>
          <AccordionComponent data={dataToLookFor} />{' '}
        </article>

        <article
          id='Source-Databases'
          className='flex flex-col gap-4 mt-20 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Source Databases
          </h3>
          <p>
            We explain the history, context and methodologies of each of the
            databases used in this portal. You can also navigate to the Metric
            Directory to explore the most important metrics from these databases
            and how they are defined and calculated.
          </p>
          <AccordionComponent data={sourceDBData} />{' '}
        </article>
      </section>
    </main>
  );
}
