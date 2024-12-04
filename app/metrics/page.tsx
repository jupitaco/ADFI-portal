import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import styles from './metrics.module.scss';
import Link from 'next/link';
import AccordionComponent from '@/components/ui/AccordionComponent';
import {
  availabilityServiceData,
  dataToLookFor,
  DemographicsData,
  deviceAccessData,
  electricityData,
  financialServiceData,
  finServData,
  identityData,
  internetAccessData,
  literacyData,
  sourceDBData,
  uptakeData,
} from '@/lib/constants';

export default function page() {
  return (
    <main className={`${styles.metrics} mt-24`}>
      <section className='  flex flex-wrap justify-between gap-3 items-center bg-grayish-100'>
        <article className='w-full lg:w-6/12 space-y-5 pl-20'>
          <h2 className='text-2xl lg:text-5xl text-pryColor font-semibold'>
            Metrics Directory
          </h2>
          <p>
            Explore themes to learn more about the relevant indicators and get
            directed to their sources.
            <br />
            <br />
            Use the page guide to navigate and learn more about how the most
            important DFI metrics are calculated, sourced and should be
            interpreted.
          </p>
        </article>
        <figure className='flex-1'>
          <Image
            src={allImages.metricshero}
            alt=''
            className='!w-full !h-full'
          />
        </figure>
      </section>

      <section className='container py-10  '>
        <h5 className='text-xl font-medium text-pryColor'>Page guide</h5>
        <div className='space-x-2 my-5'>
          <Link
            href='#overview'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Socio-economic Overview
          </Link>
          <Link
            href='#digital'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Digital Infrastructure
          </Link>

          <Link
            href='#Policy-and-Regulation'
            className='border border-grayish-200 bg-grayish-150 p-2'
          >
            Policy and Regulation
          </Link>
        </div>
        <hr className='text-grayish-150' />

        <article
          id='overview'
          className='flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Socio-economic Overview
          </h3>
          <p>
            This pillar refers to a country’s socio-economic context which
            informs the scale and nature of demand for financial services. This
            includes the demographic composition of a country, access to
            electricity, and the skills needed to access and use digital
            financial services.
          </p>

          <div>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Demographics
            </h4>
            <p>
              Successful DFI requires products and services that not only reach
              the excluded but that also meet the specific needs of different
              groups. Income, gender, location and industry of employment inform
              what products are useful and desirable.
            </p>
            <AccordionComponent className='my-5' data={DemographicsData} />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Access to Electricity
            </h4>
            <p>
              Successful DFI requires products and services that not only reach
              the excluded but that also meet the specific needs of different
              groups. Income, gender, location and industry of employment inform
              what products are useful and desirable.
            </p>
            <AccordionComponent className='my-5' data={electricityData} />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>Literacy</h4>
            <p>
              Consumers require foundational, digital and financial literacy to
              safely access, use and benefit from digital financial products and
              services.
            </p>
            <AccordionComponent className='my-5' data={literacyData} />{' '}
          </div>
        </article>

        <article
          id='digital'
          className='flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Digital Infrastructure
          </h3>
          <p>
            This pillar refers to the foundations needed to support digital
            financial inclusion. This includes device access, internet access
            and financial services infrastructure such as ATMs and agent
            networks. It also includes access to verifiable identity, and the
            infrastructure that supports that.
          </p>

          <div>
            <h4 className='text-xl text-darkGreen font-semibold'>Identity</h4>
            <p>
              Access to financial products often requires consumers to prove
              their identity. Identity systems that are digitised or use
              biometrics can strengthen consumer access to verifiable
              identification and support innovation.
            </p>
            <AccordionComponent className='my-5' data={identityData} />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Device Access
            </h4>
            <p>
              Affordable mobile devices are the most common means of accessing
              the internet and participating in the digital economy in Africa.
            </p>
            <AccordionComponent className='my-5' data={deviceAccessData} />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Internet Access
            </h4>
            <p>
              Digital financial services and products often require internet
              access. In Africa, this is best achieved through affordable and
              wide reaching mobile networks with usable speeds.
            </p>
            <AccordionComponent className='my-5' data={internetAccessData} />{' '}
          </div>
          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Financial Services Infrastructure
            </h4>
            <p>
              Financial inclusion requires consumers to have access to active
              physical points of distribution such as branches, ATMs and active
              mobile money agents.
            </p>
            <AccordionComponent className='my-5' data={financialServiceData} />{' '}
          </div>
        </article>

        <article
          id='Policy-and-Regulation'
          className='flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 '
        >
          <h3 className='text-xl lg:text-[32px] text-pryColor font-semibold'>
            Policy and Regulation
          </h3>
          <p>
            This pillar refers to the demand for and supply of traditional and
            digital financial services, and explores the maturity of the digital
            financial services ecosystem. This includes the availability uptake
            and usage of digital financial services.
          </p>

          <div>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Availability of Financial Services
            </h4>
            <p>
              A rich ecosystem of innovative digital financial services and
              service providers are more likely to cater for different groups
              and deliver tailored products that meet specific needs.
            </p>
            <AccordionComponent
              className='my-5'
              data={availabilityServiceData}
            />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Uptake of Financial Services
            </h4>
            <p>
              Consumers often require an account with a traditional FSP, a
              mobile money operator, or a fintech to store money and transact.
              This is the starting point for financial inclusion.
            </p>
            <AccordionComponent className='my-5' data={uptakeData} />{' '}
          </div>

          <div className='mt-8'>
            <h4 className='text-xl text-darkGreen font-semibold'>
              Usage of Financial Services
            </h4>
            <p>
              Active usage of digital financial services realise the benefits of
              financial inclusion. This includes safe and cost-effective
              personal, business and government transactions, as well as access
              to credit, savings and insurance.
            </p>
            <AccordionComponent className='my-5' data={finServData} />{' '}
          </div>
        </article>
      </section>
    </main>
  );
}
