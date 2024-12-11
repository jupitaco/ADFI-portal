"use client";

import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./about.module.scss";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SubscribeModal from "../components/subscribeModal/SubscribeModal";

export default function page() {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => {
    setShowModal(false);
  };

  useEffect(() => {
    setTimeout(() => {
      setShowModal(true);
    }, 1500);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {showModal && <SubscribeModal handleClose={handleClose} />}
      </AnimatePresence>
      <main className={`${styles.about} mt-24`}>
        <section className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100">
          <article className="w-full lg:w-6/12 space-y-5 pl-20">
            <h2 className="text-2xl lg:text-4xl text-pryColor font-semibold w-3/4">
              About Africa Digital Financial Inclusion
            </h2>
            <p>
              Welcome to the DFI Database produced by ADFI. Learn more about the
              purpose and structure of the Africa Digital Financial Inclusion
              Database and the portal&apos;s owner - The African Digital
              Financial Inclusion Facility. This is your starting point for
              understanding the status quo of Digital Financial Inclusion (DFI)
              across the African continent.{" "}
            </p>

            <Button className="bg-secColor">
              <a
                href="https://www.adfi.org/about-us/overview"
                target="_blank"
                rel="no referrer"
              >
                Explore more on ADFI
              </a>
            </Button>
          </article>
          <figure className="flex-1">
            <Image
              src={allImages.abouthero}
              alt=""
              className="!w-full !h-full"
            />
          </figure>
        </section>

        <section className="container py-10  ">
          <h5 className="text-xl font-medium text-pryColor">Page guide</h5>
          <div className="space-x-2 my-5">
            <Link
              href="#digital"
              className="border border-grayish-200 bg-grayish-150 p-2"
            >
              Africa Digital Financial Inclusion Facility
            </Link>
            <Link
              href="#partners"
              className="border border-grayish-200 bg-grayish-150 p-2"
            >
              Funding Partners
            </Link>
          </div>
          <hr className="text-grayish-150" />

          <article
            id="digital"
            className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
          >
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              Africa Digital Financial Inclusion Facility
            </h3>

            <p>
              This portal has been developed by ADFI. ADFI aims to accelerate
              digital financial inclusion across Africa, ensuring that 203
              million more people, of which 60% are women, have access to the
              formal economy by 2030.
              <br /> <br />
              We are a catalytic funder aimed at scaling innovative solutions
              and removing systemic barriers to the growth and uptake of digital
              financial services. We believe three pillars are critical to
              shifting the needle on digital financial inclusion across Africa.
              Gender inclusion is a core focus and cuts across all of the
              interventions that we support.
            </p>

            <div className="grid grid-cols-3 w-9/12 justify-between gap-5 my-6">
              <figure className="flex flex-col  gap-3 ">
                <Image
                  src={allImages.digital}
                  alt=""
                  className="size-[120px] mx-auto"
                />
                <figcaption className="text-xs text-center font-semibold">
                  Digital Infrastructure
                </figcaption>
              </figure>
              <figure className="flex flex-col  gap-3 ">
                <Image
                  src={allImages.policy}
                  alt=""
                  className="size-[120px] mx-auto"
                />
                <figcaption className="text-xs text-center font-semibold">
                  Policy and Regulation
                </figcaption>
              </figure>
              <figure className="flex flex-col  gap-3 ">
                <Image
                  src={allImages.product}
                  alt=""
                  className="size-[120px] mx-auto"
                />
                <figcaption className="text-xs text-center font-semibold">
                  Digital Products and Innovation
                </figcaption>
              </figure>
            </div>

            <ul className="list-disc pl-5 space-y-4 mt-8">
              <li>
                <b> Digital Infrastructure: </b>A critical barrier to financial
                inclusion is the lack of interoperable and inclusive digital
                infrastructure across Africa. The infrastructure required for
                widespread mobile connectivity and usage, like 3G coverage and
                mobile device access, is integral to the uptake of digital
                financial services, especially in rural and remote areas of
                Africa. Equally critical for the expansion of DFS is financial
                infrastructure, like ATMs, branches and interoperable systems,
                which facilitate efficient, affordable and secure transactions,
                and allows for scale.
              </li>
              <li>
                <b>Digital Products and Innovation: </b> Demand for financial
                services across Africa has moved beyond person-to-person
                payments and now includes innovations like digitally delivered
                loans and savings, or financial insurance products offered to
                customers by solar energy providers.
              </li>
              <li>
                <b>Policy and Regulation: </b> Some of the biggest bottlenecks
                to digital financial service expansion in Africa are caused by
                stringent and unsupportive regulatory frameworks. Policy and
                regulation are critical tools for protecting citizens and
                ensuring market competitiveness. However, policy and regulation
                can also stifle innovation and ultimately prevent people being
                formally included. A careful balance is needed between enabling
                experimentation and innovation whilst mitigating harms.
              </li>
            </ul>
          </article>
          <article id="partners" className="space-y-4 mt-10 w-11/12 lg:w-9/12 ">
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              Funding Partners
            </h3>

            <p>
              ADFI was established by the African Development Bank (AFDB) -
              backed by its partners, the Bill and Melinda Gates Foundation, the
              Agence Française de Développement, the Ministry of Finance of the
              Government of Luxembourg and the Ministry of the Economy and
              Finance of the Government of France.
            </p>

            <figure className="grid grid-cols-2 lg:grid-cols-7 gap-5 items-center">
              <Image src={allImages.fpartner1} alt="" />
              <Image src={allImages.fpartner2} alt="" />
              <Image src={allImages.fpartner3} alt="" />
              <Image src={allImages.fpartner4} alt="" />
              <Image src={allImages.fpartner5} alt="" />
              <Image src={allImages.fpartner6} alt="" />
              <Image src={allImages.fpartner7} alt="" />
            </figure>

            <Button className="bg-secColor">
              <a
                href="https://www.adfi.org/about-us/our-partners"
                target="_blank"
                rel="no referrer"
              >
                Read more on our Funding Partners
              </a>
            </Button>
          </article>
        </section>
      </main>
    </>
  );
}
