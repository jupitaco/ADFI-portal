'use client';
import React, { useState } from 'react';
import style from './Header.module.scss';
import Image from 'next/image';

import OtherLogo from './assets/otherLogo.svg';
import adfiLogo from './assets/adfiLogo.svg';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import HeaderMobile from './HeaderMobile';
import { AnimatePresence } from 'framer-motion';
import ContactUs from '../contactUs/ContactUs';

const Header = () => {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);
  const [showLangs, setShowLangs] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const links = [
    {
      name: 'Portal Home',
      path: '/',
    },
    {
      name: 'Countries',
      path: '/countries',
    },
    {
      name: 'Indicators',
      path: '/indicators',
    },
    {
      name: 'About ADFI',
      path: '/about',
    },
  ];

  const moreLinks = [
    {
      name: 'DFI Data Overview',
      path: '/data-overview',
    },
    {
      name: 'Case Studies & Reports',
      path: '/caseStudies',
    },
    // {
    //   name: "FAQs",
    //   path: "/faqs",
    // },
    {
      name: 'How-to Guide',
      path: '/how-to-guide',
    },
    {
      name: 'Metrics Directory',
      path: '/metrics',
    },
  ];

  const languages = [
    {
      name: 'English',
      path: '/',
    },
    {
      name: 'French',
      path: '/',
    },
    {
      name: 'Portuegese',
      path: '/',
    },
  ];

  const handleMoreToggle = () => {
    setShowMore((prev) => !prev);
  };
  const handleLangToggle = () => {
    setShowLangs((prev) => !prev);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <>
      <AnimatePresence mode='wait'>
        {showModal && <ContactUs handleClose={handleClose} />}
      </AnimatePresence>
      <header className={style.container}>
        <div className={style.content}>
          <div className={style.navLinks}>
            <div className='flex items-center'>
              <Image src={OtherLogo} alt='Logo' />

              <div className={style.line}></div>
              <Image src={adfiLogo} alt='Logo' />
            </div>
            <div className={style.line}></div>
            <nav aria-label='Main Navigation'>
              <ul className={`flex`}>
                {links.map((link: any) => (
                  //on smaller laptops?
                  <li key={link.path} className={style.navList}>
                    <Link
                      href={link.path}
                      aria-current={pathname === link.path ? 'page' : undefined}
                      passHref
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li
                  className='flex items-center cursor-pointer'
                  // onMouseEnter={handleMoreToggle}
                  // onMouseLeave={handleMoreToggle}
                  onClick={handleMoreToggle}
                >
                  More
                  <svg
                    width='12'
                    height='12'
                    viewBox='0 0 12 12'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='ml-1'
                  >
                    <path
                      d='M9.96 4.47498L6.7 7.73498C6.315 8.11998 5.685 8.11998 5.3 7.73498L2.04 4.47498'
                      stroke='white'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                  {showMore && (
                    <div
                      className={`${style.dropDownMore}
                      animate__animated animate__fadeIn animate__faster`}
                      // {style.dropDownMore}
                    >
                      <ul>
                        {moreLinks.map((link) => (
                          <li key={link.path}>
                            <Link
                              href={link.path}
                              aria-current={
                                pathname === link.path ? 'page' : undefined
                              }
                              passHref
                            >
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              </ul>
            </nav>
          </div>
          <div className={style.navLinks}>
            <div className={style.searchBox}>
              <svg
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <g clipPath='url(#clip0_9401_9332)'>
                  <path
                    d='M14.6667 14.6666L13.3334 13.3333M7.66671 14C8.49841 14 9.32197 13.8362 10.0904 13.5179C10.8588 13.1996 11.5569 12.7331 12.1451 12.145C12.7332 11.5569 13.1997 10.8587 13.5179 10.0903C13.8362 9.32191 14 8.49835 14 7.66665C14 6.83494 13.8362 6.01138 13.5179 5.24298C13.1997 4.47459 12.7332 3.77641 12.1451 3.1883C11.5569 2.6002 10.8588 2.13369 10.0904 1.81541C9.32197 1.49713 8.49841 1.33331 7.66671 1.33331C5.987 1.33331 4.37609 2.00057 3.18836 3.1883C2.00063 4.37603 1.33337 5.98694 1.33337 7.66665C1.33337 9.34635 2.00063 10.9573 3.18836 12.145C4.37609 13.3327 5.987 14 7.66671 14Z'
                    stroke='white'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </g>
                <defs>
                  <clipPath id='clip0_9401_9332'>
                    <rect width='16' height='16' fill='white' />
                  </clipPath>
                </defs>
              </svg>
              <input type='text' placeholder='Search...' aria-label='Search' />
            </div>
            <nav aria-label='More Navigation'>
              <ul className='flex'>
                <li
                  className='flex items-center cursor-pointer mr-6 ml-10'
                  // onMouseEnter={handleLangToggle}
                  //onMouseLeave={handleLangToggle}
                  onClick={handleLangToggle}
                >
                  English
                  <svg
                    width='12'
                    height='12'
                    viewBox='0 0 12 12'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='ml-1'
                  >
                    <path
                      d='M9.96 4.47498L6.7 7.73498C6.315 8.11998 5.685 8.11998 5.3 7.73498L2.04 4.47498'
                      stroke='white'
                      strokeMiterlimit='10'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                  {showLangs && (
                    <div
                      className={`${style.dropDownLang}
                      animate__animated animate__fadeIn animate__faster`}
                      // {style.dropDownMore}
                    >
                      <ul>
                        {languages.map((lang) => (
                          <li key={lang.path}>
                            <Link
                              href={lang.path}
                              aria-current={
                                pathname === lang.path ? 'page' : undefined
                              }
                              passHref
                            >
                              {lang.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
                <li
                  className='cursor-pointer'
                  onClick={() => setShowModal(true)}
                >
                  <a
                  // href="mailto:adfi@afdb.org"
                  // rel="noopener noreferrer"
                  // aria-current={pathname === "/contact" ? "page" : undefined}
                  //passHref
                  >
                    Contact us
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
        <HeaderMobile />
      </header>
    </>
  );
};

export default Header;
