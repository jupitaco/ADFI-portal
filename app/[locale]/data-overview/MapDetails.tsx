"use client";
import React, { useState } from "react";
import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import data from "@/app/[locale]/utils/data/africanCodes.json";
import countries from "./world_countries.json";
import africanCountryCodes from "@/app/[locale]/utils/data/africanCodes.json";
//import sampleJSON from "@/app/[locale]/utils/data/saample.json";
import toolImg from "./tool.svg";

import style from "../components/charts/Charts.module.scss";
import Image from "next/image";
import { formatLargeNumber } from "@/app/[locale]/utils/format";

const MapOne = (props: any) => {
  const [tooltipContent, setTooltipContent] = useState("");
  function isWidthLessThanOrEqual500() {
    return window.innerWidth <= 500;
  }
  function getAfricanCountries(geojsonData: any) {
    // List of ISO codes for African countries

    // Filter the GeoJSON data by checking if the country's ISO code is in the list
    return {
      type: "FeatureCollection",
      features: geojsonData.features.filter((country: { id: string }) =>
        africanCountryCodes.includes(country.id)
      ),
    };
  }

  const allCountriesGeoJSON = countries;
  const africanCountries = getAfricanCountries(allCountriesGeoJSON);

  const [projectionScale, setProjectionScale] = useState(
    isWidthLessThanOrEqual500() ? 255 : 375
  );

  //console.log("mapdata", props?.mapData);

  // Scale
  const increaseScale = () => {
    setProjectionScale((prevScale) => prevScale + 25);
  };
  const decreaseScale = () => {
    setProjectionScale((prevScale) => Math.max(25, prevScale - 25)); // Prevents scale from going below 5
  };

  const minValue = 0;
  const maxValue = 70;

  const legendsArr: any = !isWidthLessThanOrEqual500()
    ? [
        {
          anchor: "right",
          direction: "column",
          justify: true,
          translateX: -100,
          translateY: -40,
          itemsSpacing: 0,
          itemWidth: 92,
          itemHeight: 18,
          itemDirection: "left-to-right",
          itemOpacity: 0.85,
          symbolSize: 18,

          effects: [
            {
              on: "hover",
              style: {
                itemTextColor: "#000000",
                itemOpacity: 1,
              },
            },
          ],
          //range: [minValue, maxValue],
        },
      ]
    : [];

  return (
    <>
      <ResponsiveChoroplethCanvas
        data={data}
        features={africanCountries?.features}
        //features={props?.mapData?.features}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        //colors="RdBu"
        colors="BuGn"
        unknownColor="#F0F0F0"
        label="properties.name"
        //label={customLabel}
        valueFormat=".2s"
        graticuleLineColor="#dddddd"
        projectionScale={projectionScale}
        projectionTranslation={props?.translation}
        projectionRotation={[0, 0, 0]}
        //enableGraticule={true}
        // graticuleLineColor="transparent"
        borderWidth={0.3}
        //borderColor="transparent"
        borderColor="#999999"
        isInteractive={true}
        domain={[minValue, maxValue]}
        legends={legendsArr}
        //tooltip={customLabel}
        tooltip={({ feature }) => {
          // console.log("feeee", feature);
          return (
            feature?.value && (
              <div className={style.tooltip}>
                <div className={style.toolImage}>
                  <Image src={toolImg} alt="label" />
                </div>
                <div className={style.toolTxt}>
                  <p> {(feature as any)?.properties?.name}</p>

                  {/* <h3> {formatLargeNumber((feature as any)?.showData)}</h3> */}
                  <h3
                    style={{
                      fontSize: "8px",
                      width: "60%",
                      textAlign: "center",
                      margin: "auto",
                    }}
                  >
                    {(feature as any)?.showData}
                  </h3>
                </div>
              </div>
            )
          );
        }}
      />
      <div className={style.zTxt}>
        <p style={{ width: "100%" }}>Map zoom</p>
      </div>

      <div
        style={{
          display: "flex",
        }}
        className={style.zoomBtns}
      >
        <button className={style.plus} onClick={increaseScale}>
          +
        </button>
        <button className={style.minus} onClick={decreaseScale}>
          -
        </button>
      </div>
    </>
  );
};

export default MapOne;
