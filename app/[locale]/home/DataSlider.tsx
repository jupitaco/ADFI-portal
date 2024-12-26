import React, { useEffect, useRef, useState } from "react";
import style from "./PortalHome.module.scss";
import Image from "next/image";
import Slider from "react-slick";

import LeftOff from "./assets/leftoff.svg";
import LeftOn from "./assets/lefton.svg";
import RightOn from "./assets/righton.svg";
// import Chart1 from "./assets/chart1.png";
// import Chart2 from "./assets/chart2.png";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { customPublicRequest } from "../utils/requestMethods";
import { reverseConvertedFieldnames } from "../utils/format";
import MainLineChart from "./charts/LineChart";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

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

  const endpoint1 = `/drupalconnection/indicators/all-groups/search/africa/process-data?keyword=population`;
  const endpoint2 = `/drupalconnection/indicators/all-groups/search/africa/process-data?keyword=access to elctricity`;
  // individual fetch
  const indiQuery1 = useQuery({
    queryKey: ["indi1"],
    queryFn: async () =>
      await customPublicRequest.get(endpoint1).then((res: any) => {
        return res?.data;
      }),
  });
  const indiQuery2 = useQuery({
    queryKey: ["indi2"],
    queryFn: async () =>
      await customPublicRequest.get(endpoint2).then((res: any) => {
        return res?.data;
      }),
  });

  function transformKeywordData(
    data: InputData,
    keyword: string,
    latestLocation: string
  ): TransformedData[] {
    if (!indiQuery1?.data) return [];

    // convert keyword back to drupal coded format
    const convertedKeyword: string = reverseConvertedFieldnames(keyword);
    const yearData = data[convertedKeyword]?.years;

    return (
      Object?.entries(yearData || {})
        // Filter out empty values
        .filter(([_, value]) => value !== "")
        .map(([year, value]) => ({
          year: parseInt(year),
          countryName: latestLocation,
          value: parseFloat(value) || null,
        }))
    );
  }

  useEffect(() => {
    if (indiQuery1?.data) {
      const res = transformKeywordData(
        indiQuery1 && indiQuery1?.data,
        "population",
        "Africa"
      );
      // setIndiResult(res);
      const colors: string[] = [
        "#367347",
        "#DE7D1E",
        "#397DC1",
        "#256A3C",
        "#022C47",
      ];
      const transformData = () => {
        const regions: string[] = ["Africa"];

        // Then create the final format for each region
        return regions?.map((region, index) => ({
          region: region,
          color: colors[index % colors.length],
          data: res ? res.slice(0, -1) : [],
        }));
      };
      const formattedData: any = transformData();
      console.log("formattedData >>>>", formattedData);
      setChartData1(formattedData);
    }
  }, [indiQuery1?.data]);
  useEffect(() => {
    if (indiQuery2?.data) {
      const res = transformKeywordData(
        indiQuery2 && indiQuery2?.data,
        "access to elctricity",
        "Africa"
      );
      // setIndiResult(res);
      const colors: string[] = [
        "#367347",
        "#DE7D1E",
        "#397DC1",
        "#256A3C",
        "#022C47",
      ];
      const transformData = () => {
        const regions: string[] = ["Africa"];

        // Then create the final format for each region
        return regions?.map((region, index) => ({
          region: region,
          color: colors[index % colors.length],
          data: res ? res.slice(0, -1) : [],
        }));
      };
      const formattedData: any = transformData();
      console.log("formattedData >>>>", formattedData);
      setChartData2(formattedData);
    }
  }, [indiQuery2?.data]);

  const router = useRouter();
  const handleIndicator = () => {
    if (slideIndex === 0) {
      localStorage.setItem("currentIndicator", "population");
      router.push("/indicator/population");
    } else {
      localStorage.setItem("currentIndicator", "access_to_electricity");
      router.push("/indicator/access_to_electricity");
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
                {/* <Image src={Chart1} alt="chart1" /> */}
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
