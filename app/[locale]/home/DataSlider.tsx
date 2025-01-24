import React, { useEffect, useRef, useState } from "react";
import style from "./PortalHome.module.scss";
import Image from "next/image";
import Slider from "react-slick";

import LeftOff from "./assets/leftoff.svg";
import LeftOn from "./assets/lefton.svg";
import RightOn from "./assets/righton.svg";

import { useQuery } from "@tanstack/react-query";
import { customPublicRequest } from "../utils/requestMethods";
import {
  cleanUrlPath,
  convertFieldName,
  reverseConvertedFieldnames,
  underscores,
} from "../utils/format";
import MainLineChart from "./charts/LineChart";
//import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";

const DataSlider = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [chartData1, setChartData1] = useState<any>();
  const [chartData2, setChartData2] = useState<any>();
  const [chartData3, setChartData3] = useState<any>();
  const [chartData4, setChartData4] = useState<any>();
  const [chartData5, setChartData5] = useState<any>();

  const customSlider = useRef<Slider | null>(null);
  const slideSettings = {
    dots: false,
    //fade: true,
    arrows: false,
    infinite: true,
    autoplay: true,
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

  // individual fetch
  const indiQueryM = useQuery({
    queryKey: ["afrFive"],
    queryFn: async () =>
      await customPublicRequest
        .get(`/adfistreamone/indicator-search/top-five`)
        .then((res: any) => {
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

  //console.log("indi new > ", indiQueryM?.data[0]?.aggregatedValues);

  // useEffect(() => {
  //   const popData: any = transformDataOptimized(indiQuery1?.data);

  //   console.log("uncut Data", indiQuery1?.data);
  //   // console.log("popData", popData);
  //   setChartData1(popData || []);

  //   const electData: any = transformDataOptimized(indiQuery2?.data);
  //   //console.log("electData", electData);
  //   setChartData2(electData || []);
  // }, [indiQuery1.data, indiQuery2.data]);

  useEffect(() => {
    //const popData: any = transformDataOptimized(indiQuery1?.data);
    //console.log("main Data", indiQueryM?.data);
    if (indiQueryM?.data?.length >= 1) {
      const data1: any = transformDataOptimized(
        indiQueryM?.data[0]?.aggregatedValues
      );
      setChartData1(data1 || []);

      const data2: any = transformDataOptimized(
        indiQueryM?.data[1]?.aggregatedValues
      );
      setChartData2(data2 || []);

      const data3: any = transformDataOptimized(
        indiQueryM?.data[2]?.aggregatedValues
      );
      setChartData3(data3 || []);

      const data4: any = transformDataOptimized(
        indiQueryM?.data[3]?.aggregatedValues
      );
      setChartData4(data4 || []);

      const data5: any = transformDataOptimized(
        indiQueryM?.data[4]?.aggregatedValues
      );
      setChartData5(data5 || []);
    }
  }, [indiQueryM.data]);

  const router = useRouter();
  const handleIndicator = () => {
    if (indiQueryM?.data) {
      const indicator1 = indiQueryM?.data[0];
      const indicator2 = indiQueryM?.data[1];
      const indicator3 = indiQueryM?.data[2];
      const indicator4 = indiQueryM?.data[3];
      const indicator5 = indiQueryM?.data[4];

      if (slideIndex === 0) {
        const indiObj = {
          english: indicator1?.indicator,
          french: indicator1?.description?.french_indicator_name,
          portuguese: indicator1?.description?.portuguese_indicator_name,
        };
        localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
        router.push(
          `/indicator/${
            indicator1?.indicator &&
            cleanUrlPath(
              convertFieldName(indicator1?.indicator).replace(/\//g, "_")
            )
          }` as "/indicator/:slug"
        );
      } else if (slideIndex === 1) {
        const indiObj = {
          english: indicator2?.indicator,
          french: indicator2?.description?.french_indicator_name,
          portuguese: indicator2?.description?.portuguese_indicator_name,
        };
        localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
        router.push(
          `/indicator/${
            indicator2?.indicator &&
            cleanUrlPath(
              convertFieldName(indicator2?.indicator).replace(/\//g, "_")
            )
          }` as "/indicator/:slug"
        );
      } else if (slideIndex === 2) {
        const indiObj = {
          english: indicator3?.indicator,
          french: indicator3?.description?.french_indicator_name,
          portuguese: indicator3?.description?.portuguese_indicator_name,
        };
        localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
        router.push(
          `/indicator/${
            indicator3?.indicator &&
            cleanUrlPath(
              convertFieldName(indicator3?.indicator).replace(/\//g, "_")
            )
          }` as "/indicator/:slug"
        );
      } else if (slideIndex === 3) {
        const indiObj = {
          english: indicator4?.indicator,
          french: indicator4?.description?.french_indicator_name,
          portuguese: indicator4?.description?.portuguese_indicator_name,
        };
        localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
        router.push(
          `/indicator/${
            indicator4?.indicator &&
            cleanUrlPath(
              convertFieldName(indicator4?.indicator).replace(/\//g, "_")
            )
          }` as "/indicator/:slug"
        );
      } else if (slideIndex === 4) {
        const indiObj = {
          english: indicator5?.indicator,
          french: indicator5?.description?.french_indicator_name,
          portuguese: indicator5?.description?.portuguese_indicator_name,
        };
        localStorage.setItem("currentIndicator", JSON.stringify(indiObj));
        router.push(
          `/indicator/${
            indicator5?.indicator &&
            cleanUrlPath(
              convertFieldName(indicator5?.indicator).replace(/\//g, "_")
            )
          }` as "/indicator/:slug"
        );
      }
    }
  };

  const t = useTranslations("Homepage");
  const locale = useLocale();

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
        <div className={style.boxBody + " " + style.box3}>
          <Slider
            {...slideSettings}
            //ref={(slider) => {customSlider = slider}}
            ref={customSlider}
          >
            <div className={style.singleIndicator}>
              <div className={style.chartBx}>
                {indiQueryM?.isLoading && (
                  <div className={style.loader}>Loading...</div>
                )}
                {chartData1 &&
                  chartData1.length >= 1 &&
                  !indiQueryM?.isLoading && (
                    <MainLineChart chartData={chartData1} />
                  )}
              </div>
              {indiQueryM?.data && (
                <div className={style.indicatorTxt}>
                  {/* <h3>{t("population")}</h3> */}
                  <h3>
                    {locale === "en"
                      ? convertFieldName(indiQueryM?.data[0]?.indicator || " ")
                      : locale === "fr"
                      ? convertFieldName(
                          indiQueryM?.data[0]?.description
                            ?.french_indicator_name || " "
                        )
                      : convertFieldName(
                          indiQueryM?.data[0]?.description
                            ?.portuguese_indicator_name || " "
                        )}
                  </h3>
                  {/* <p>{t("populationtxt")}</p> */}
                  <p>
                    {locale === "en"
                      ? indiQueryM?.data[0]?.description?.long_definition?.substr(
                          0,
                          150
                        )
                      : locale === "fr"
                      ? indiQueryM?.data[0]?.description?.french_long_definition?.substr(
                          0,
                          150
                        )
                      : indiQueryM?.data[0]?.description?.portuguese_long_definition?.substr(
                          0,
                          150
                        )}
                    {indiQueryM?.data[0]?.description?.long_definition
                      ?.length >= 150
                      ? "..."
                      : " "}
                  </p>
                </div>
              )}
            </div>
            <div className={style.singleIndicator}>
              {indiQueryM?.isLoading && (
                <div className={style.loader}>Loading...</div>
              )}
              {chartData2 &&
                chartData2.length >= 1 &&
                !indiQueryM?.isLoading && (
                  <MainLineChart chartData={chartData2} />
                )}
              {indiQueryM?.data && (
                <div className={style.indicatorTxt}>
                  <h3>
                    {locale === "en"
                      ? convertFieldName(indiQueryM?.data[1]?.indicator || " ")
                      : locale === "fr"
                      ? convertFieldName(
                          indiQueryM?.data[1]?.description
                            ?.french_indicator_name || " "
                        )
                      : convertFieldName(
                          indiQueryM?.data[1]?.description
                            ?.portuguese_indicator_name || " "
                        )}
                  </h3>
                  {/* <p>{t("accessTxt")}</p> */}
                  <p>
                    {locale === "en"
                      ? indiQueryM?.data[0]?.description?.long_definition?.substr(
                          0,
                          150
                        )
                      : locale === "fr"
                      ? indiQueryM?.data[0]?.description?.french_long_definition?.substr(
                          0,
                          150
                        )
                      : indiQueryM?.data[0]?.description?.portuguese_long_definition?.substr(
                          0,
                          150
                        )}
                    {indiQueryM?.data[1]?.description?.long_definition?.length >
                    150
                      ? "..."
                      : " "}
                  </p>
                </div>
              )}
            </div>
            <div className={style.singleIndicator}>
              {indiQueryM?.isLoading && (
                <div className={style.loader}>Loading...</div>
              )}
              {chartData3 &&
                chartData3.length >= 1 &&
                !indiQueryM?.isLoading && (
                  <MainLineChart chartData={chartData3} />
                )}
              {indiQueryM?.data && (
                <div className={style.indicatorTxt}>
                  <h3>
                    {locale === "en"
                      ? convertFieldName(indiQueryM?.data[2]?.indicator || " ")
                      : locale === "fr"
                      ? convertFieldName(
                          indiQueryM?.data[2]?.description
                            ?.french_indicator_name || " "
                        )
                      : convertFieldName(
                          indiQueryM?.data[2]?.description
                            ?.portuguese_indicator_name || " "
                        )}
                  </h3>
                  {/* <p>{t("accessTxt")}</p> */}
                  <p>
                    {locale === "en"
                      ? indiQueryM?.data[0]?.description?.long_definition?.substr(
                          0,
                          150
                        )
                      : locale === "fr"
                      ? indiQueryM?.data[0]?.description?.french_long_definition?.substr(
                          0,
                          150
                        )
                      : indiQueryM?.data[0]?.description?.portuguese_long_definition?.substr(
                          0,
                          150
                        )}
                    {indiQueryM?.data[2]?.description?.long_definition?.length >
                    150
                      ? "..."
                      : " "}
                  </p>
                </div>
              )}
            </div>
            <div className={style.singleIndicator}>
              {indiQueryM?.isLoading && (
                <div className={style.loader}>Loading...</div>
              )}
              {chartData4 &&
                chartData4.length >= 1 &&
                !indiQueryM?.isLoading && (
                  <MainLineChart chartData={chartData4} />
                )}
              {indiQueryM?.data && (
                <div className={style.indicatorTxt}>
                  <h3>
                    {locale === "en"
                      ? convertFieldName(indiQueryM?.data[3]?.indicator || " ")
                      : locale === "fr"
                      ? convertFieldName(
                          indiQueryM?.data[3]?.description
                            ?.french_indicator_name || " "
                        )
                      : convertFieldName(
                          indiQueryM?.data[3]?.description
                            ?.portuguese_indicator_name || " "
                        )}
                  </h3>
                  {/* <p>{t("accessTxt")}</p> */}
                  <p>
                    {locale === "en"
                      ? indiQueryM?.data[0]?.description?.long_definition?.substr(
                          0,
                          150
                        )
                      : locale === "fr"
                      ? indiQueryM?.data[0]?.description?.french_long_definition?.substr(
                          0,
                          150
                        )
                      : indiQueryM?.data[0]?.description?.portuguese_long_definition?.substr(
                          0,
                          150
                        )}
                    {indiQueryM?.data[3]?.description?.long_definition?.length >
                    150
                      ? "..."
                      : " "}
                  </p>
                </div>
              )}
            </div>
            <div className={style.singleIndicator}>
              {indiQueryM?.isLoading && (
                <div className={style.loader}>Loading...</div>
              )}
              {chartData5 &&
                chartData5.length >= 1 &&
                !indiQueryM?.isLoading && (
                  <MainLineChart chartData={chartData5} />
                )}
              {indiQueryM?.data && (
                <div className={style.indicatorTxt}>
                  <h3>
                    {locale === "en"
                      ? convertFieldName(indiQueryM?.data[4]?.indicator || " ")
                      : locale === "fr"
                      ? convertFieldName(
                          indiQueryM?.data[4]?.description
                            ?.french_indicator_name || " "
                        )
                      : convertFieldName(
                          indiQueryM?.data[4]?.description
                            ?.portuguese_indicator_name || " "
                        )}
                  </h3>
                  {/* <p>{t("accessTxt")}</p> */}
                  <p>
                    {locale === "en"
                      ? indiQueryM?.data[0]?.description?.long_definition?.substr(
                          0,
                          150
                        )
                      : locale === "fr"
                      ? indiQueryM?.data[0]?.description?.french_long_definition?.substr(
                          0,
                          150
                        )
                      : indiQueryM?.data[0]?.description?.portuguese_long_definition?.substr(
                          0,
                          150
                        )}
                    {indiQueryM?.data[4]?.description?.long_definition?.length >
                    150
                      ? "..."
                      : " "}
                  </p>
                </div>
              )}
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
