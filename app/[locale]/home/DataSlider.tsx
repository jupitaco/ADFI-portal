import React, { useEffect, useRef, useState } from "react";
import style from "./PortalHome.module.scss";
import Image from "next/image";
import Slider from "react-slick";

import LeftOff from "./assets/leftoff.svg";
import LeftOn from "./assets/lefton.svg";
import RightOn from "./assets/righton.svg";

import { useQuery } from "@tanstack/react-query";
import { customPublicRequest } from "../utils/requestMethods";
import { reverseConvertedFieldnames } from "../utils/format";
import MainLineChart from "./charts/LineChart";
//import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";

const DataSlider = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [chartData1, setChartData1] = useState<any>();
  const [chartData2, setChartData2] = useState<any>();
  const customSlider = useRef<Slider | null>(null);
  const slideSettings = {
    dots: false,
    //fade: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    speed: 600,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    //centerMode: true,
    //centerPadding: 50,
    beforeChange: (current: any, next: any) => setSlideIndex(next),
    responsive: [
      {
        breakpoint: 1080,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  interface YearData2 {
    [year: string]: string;
  }

  interface CategoryData {
    years: YearData2;
  }

  interface InputData {
    [category: string]: CategoryData;
  }

  interface TransformedData {
    year: number;
    countryName: string;
    value: number | null;
  }

  const endpoint1 = `adfistreamone/indicator/africa/aggregate?indicatorName=Population`;
  const endpoint2 = `adfistreamone/indicator/africa/aggregate?indicatorName=Access_to_electricity`;
  // individual fetch
  const indiQuery1 = useQuery({
    queryKey: ["afr1"],
    queryFn: async () =>
      await customPublicRequest.get(endpoint1).then((res: any) => {
        return res?.data;
      }),
  });
  const indiQuery2 = useQuery({
    queryKey: ["afr2"],
    queryFn: async () =>
      await customPublicRequest.get(endpoint2).then((res: any) => {
        return res?.data;
      }),
  });

  function transformDataOptimized(
    data: { totalValue: number; year: string }[]
  ): {
    region: string;
    color: string;
    data: { year: number; countryName: string; value: number }[];
  }[] {
    if (!Array.isArray(data)) {
      console.error("Error: Input data is not an array.");
      return [];
    }

    const filteredData = data.filter(
      (item) => typeof item.year === "string" && !isNaN(Number(item.year))
    );

    const groupedData: { [key: string]: number } = {};
    for (let i = 0; i < filteredData.length; i++) {
      const item = filteredData[i];
      const year = Number(item.year);
      groupedData[year] = (groupedData[year] || 0) + item.totalValue;
    }

    const transformedData: {
      region: string;
      color: string;
      data: { year: number; countryName: string; value: number }[];
    } = {
      region: "Africa", // Replace with the actual region name if needed
      color: "#367347", // Replace with the desired color
      data: [],
    };

    for (const year in groupedData) {
      transformedData.data.push({
        year: Number(year),
        countryName: "Africa", // Replace with the actual region name if needed
        value: groupedData[year],
      });
    }

    return [transformedData];
  }

  useEffect(() => {
    const popData: any = transformDataOptimized(indiQuery1?.data);
    console.log("popData", popData);
    setChartData1(popData || []);

    const electData: any = transformDataOptimized(indiQuery2?.data);
    console.log("electData", electData);
    setChartData2(electData || []);
  }, [indiQuery1.data, indiQuery2.data]);

  const router = useRouter();
  const handleIndicator = () => {
    if (slideIndex === 0) {
      localStorage.setItem("currentIndicator", "population");
      router.push("/indicator/population" as "/indicator/:slug");
    } else {
      localStorage.setItem("currentIndicator", "Access to electricity");
      router.push("/indicator/access_to_electricity" as "/indicator/:slug");
    }
  };

  const t = useTranslations("Homepage");

  return (
    <div className={style.exploreBox}>
      <div className={style.eBox}>
        <div className={style.boxTop}>
          <p>{t("box3")}</p>
          <div className={style.arrows}>
            <Image
              src={slideIndex !== 0 ? LeftOn : LeftOff}
              alt="arrowleft"
              //onClick={() => customSlider.slickPrev()}
              onClick={() => customSlider.current?.slickPrev()}
            />
            <Image
              src={RightOn}
              alt="arrowright"
              onClick={() => customSlider.current?.slickNext()}
            />
          </div>
        </div>
        <div className={style.boxBody}>
          <Slider
            {...slideSettings}
            //ref={(slider) => {customSlider = slider}}
            ref={customSlider}
          >
            <div className={style.singleIndicator}>
              <div className={style.chartBx}>
                {indiQuery1?.isLoading && (
                  <div className={style.loader}>Loading...</div>
                )}
                {chartData1 &&
                  chartData1.length >= 1 &&
                  !indiQuery1?.isLoading && (
                    <MainLineChart chartData={chartData1} />
                  )}
              </div>

              <div className={style.indicatorTxt}>
                <h3>Population</h3>
                <p>
                  Total population is based on the de facto definition of
                  population, which counts all residents regardless of legal
                  status or citizenship. The values shown are midyear estimates.
                </p>
              </div>
            </div>
            <div className={style.singleIndicator}>
              {indiQuery2?.isLoading && (
                <div className={style.loader}>Loading...</div>
              )}
              {chartData2 &&
                chartData2.length >= 1 &&
                !indiQuery2?.isLoading && (
                  <MainLineChart chartData={chartData2} />
                )}
              <div className={style.indicatorTxt}>
                <h3>Access to electricity</h3>
                {/* <p>
                  Female population between the ages 15 to 64. Population is
                  based on the de facto definition of population, which counts
                  all residents regardless of legal status or citizenship.
                </p> */}
              </div>
            </div>
          </Slider>
        </div>
      </div>
      <div className={style.boxBtn}>
        <button onClick={handleIndicator}>{t("box3Btn")}</button>
      </div>
    </div>
  );
};

export default DataSlider;
