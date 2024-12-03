import { allImages } from '@/public/images/allImages';
import Image from 'next/image';
import styles from './about.module.scss';
import { Button } from '@/components/ui/button';

export default function page() {
  return (
    <main className={`${styles.about} mt-24`}>
      <section className='  flex flex-wrap justify-between gap-3 items-center bg-grayish-100'>
        <article className='w-full lg:w-5/12 space-y-5 pl-16'>
          <h2 className='text-2xl lg:text-5xl text-pryColor font-semibold'>
            About ADFI
          </h2>
          <p>
            Welcome to the DFI Database produced by ADFI. Learn more about the
            purpose and structure of the Africa Digital Financial Inclusion
            Database and the portal&apos;s owner - The African Digital Financial
            Inclusion Facility. This is your starting point for understanding
            the status quo of Digital Financial Inclusion (DFI) across the
            African continent.{' '}
          </p>

          <Button className='bg-secColor'>Explore more on ADFI</Button>
        </article>
        <figure className='flex-1'>
          <Image src={allImages.abouthero} alt='' className='!w-full !h-full' />
        </figure>
      </section>
    </main>
  );
}
