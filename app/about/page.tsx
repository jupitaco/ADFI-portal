"use client";

import { allImages } from "@/public/images/allImages";
import Image from "next/image";
import styles from "./about.module.scss";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import SubscribeModal from "../components/subscribeModal/SubscribeModal";
import { handleScroll } from "@/lib/utils";
import ShowScroll from "../components/ShowScroll";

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

      <main className={`${styles.about} mt-24`} id="top">
        <section className="  flex flex-wrap justify-between gap-3 items-center bg-grayish-100">
          <ShowScroll />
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
            <a
              href="#digital"
              onClick={(e) => handleScroll(e, "#digital")}
              className="border border-grayish-200 bg-grayish-150 p-2"
            >
              Africa Digital Financial Inclusion Facility
            </a>
            <a
              href="#partners"
              onClick={(e) => handleScroll(e, "#partners")}
              className="border border-grayish-200 bg-grayish-150 p-2"
            >
              Funding Partners
            </a>
          </div>
          <hr className="text-grayish-150" />

          <article
            id="digital"
            className="flex flex-col gap-4 mt-10 w-11/12 lg:w-9/12 "
          >
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              Africa Digital Financial Inclusion Facility (ADFI)
            </h3>
            <p>
              This portal has been developed by the Africa Digital Financial
              Inclusion Facility (ADFI).
              <br />
              <br />
              As a leading pan-African multi-donor fund, ADFI seeks to break
              down barriers to the growth, uptake and use of digital financial
              solutions to accelerate financial inclusion in general and reduce
              the gender gap in financial inclusion in particular.
              <br />
              <br />
              ADFI works to make digital financial solutions in Africa valuable,
              affordable, safe and accessible by making strategic and catalytic
              investments across three main pillars: (i) digital infrastructure
              (ii) policy and regulation and (iii) products and innovation with
              gender inclusion and capacity building as cross-cutting themes.
              For more information: <a href="www.adfi.org">www.adfi.org</a>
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
                <b>
                  Digital Infrastructure: Providing the foundations to reach the
                  largest share of Africans
                </b>{" "}
                <br />A critical barrier to financial inclusion is the lack of
                inclusive digital infrastructure across Africa. The
                infrastructure required for widespread mobile connectivity and
                usage is integral to the uptake and use of digital financial
                services, especially in rural and remote areas of Africa.
                Equally critical for the expansion of digital financial services
                is financial infrastructure, like interoperable digital payment
                systems and distribution networks, as well as digital
                identification, e-commerce, Artificial-Intelligence and robust
                security platforms, which facilitate efficient, affordable and
                secure transactions, and allow for scale.
              </li>
              <li>
                <b>
                  Policy and Regulation: Supporting African regulators to create
                  an enabling environment for financial inclusion.{" "}
                </b>{" "}
                <br />
                Recognising that policy and regulation are critical tools for
                protecting citizens and ensuring market competitiveness, ADFI is
                committed to invest in financial regulation and policies that
                keep pace with digital infrastructure improvements and
                technology innovations across Africa. Working with key
                regulatory bodies, such as central banks, competition
                authorities, regional economic integration bodies, and
                government ministries, ADFI seeks to support enabling
                environments for financial inclusion. Such partnerships aim to
                advocate for changes in policies and regulations that build
                capacity across the digital financial services ecosystem and
                address policy barriers that hinder access for women and other
                opportunities such as agency banking, micro loans, savings and
                insurance through investments. 
              </li>
              <li>
                <b>
                  Digital Products and Innovation: Leveraging technology for a
                  more financially-inclusive Africa.{" "}
                </b>{" "}
                <br /> Scaling up digital financial services innovations can
                help boost shared prosperity, resilience and livelihoods,
                unlocking multiple income and revenue opportunities and enabling
                financial inclusion for the underserved and excluded populations
                – MSMEs, youth, women, rural populations, among others. Beyond
                basic banking and payment solutions, digital financial solutions
                can provide essential tools across both financial and real
                sectors, facilitating the realisation of innovative use cases in
                the financial services, small business, agricultural, green
                finance, education, health, transport and energy sectors.
              </li>
            </ul>{" "}
            <p>
              ADFI mainstreams capacity building and gender inclusion as
              cross-cutting themes across all our work:
            </p>
            <ul className="list-disc pl-5 space-y-4 mt-2">
              <li>
                <b>
                  Capacity building: Elevating DFS stakeholder capacity to
                  advance inclusive growth across the continent.
                </b>{" "}
                <br /> A cross-cutting workstream to reinforce partners'
                capacities across ADFI projects, supporting awareness-raising
                and skill development across the digital financial ecosystem in
                order to stimulate innovation and digital adoption.
              </li>
              <li>
                <b>
                  Gender inclusion: Investing in inclusive DFS that will make a
                  lasting impact on the lives of women across the continent.
                </b>{" "}
                <br /> When women access digital financial services, they are
                able to access some of the basic tools needed to thrive in the
                formal economy and are better positioned to start businesses,
                invest in their future and provide for their families. ADFI
                supports initiatives that are gender-intentional or
                gender-transformative, that is to either to be designed to
                transform gender power relations and actively seek to change
                gender norms or to reduce the gender gap in access to digital
                financial solutions and resources.
              </li>
            </ul>
          </article>
          <article id="partners" className="space-y-4 mt-10 w-11/12 lg:w-9/12 ">
            <h3 className="text-xl lg:text-[32px] text-pryColor font-semibold">
              Funding Partners
            </h3>

            <p>
              The Africa Digital Financial Inclusion Facility (ADFI) was
              launched in 2019 by the African Development Bank in partnership
              with the Gates Foundation, the French Development Agency (AFD),
              the Ministry of Finance, Government of Luxembourg, joined by the
              Ministry for the Economy, Finance and Industrial and Digital
              Sovereignty, France, the Women's Enterprise Finance Initiative
              (We-Fi) and the Ministry of Finance, India in 2020, 2022 and 2023
              respectively.  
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
