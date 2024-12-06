"use client";
import React, { useState } from "react";
import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import data from "@/app/utils/data/africanCodes.json";
import countries from "@/app/utils/data/world_countries.json";
import africanCountryCodes from "@/app/utils/data/africanCodes.json";
//import sampleJSON from "@/app/utils/data/saample.json";
import toolImg from "./tool.svg";

import style from "./Charts.module.scss";
import Image from "next/image";
import { formatLargeNumber } from "@/app/utils/format";

const MapOne = (props: any) => {
  const [tooltipContent, setTooltipContent] = useState("");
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

  const [projectionScale, setProjectionScale] = useState(326);

  // Scale
  const increaseScale = () => {
    setProjectionScale((prevScale) => prevScale + 25);
  };
  const decreaseScale = () => {
    setProjectionScale((prevScale) => Math.max(25, prevScale - 25)); // Prevents scale from going below 5
  };

  // const customLabel = (feature: any) => (
  //   <div style={labelStyle}>
  //     <strong>{(feature as any)?.properties?.name}</strong>
  //     {feature?.value && <p>Value:{(feature as any)?.value}</p>}
  //   </div>
  // );
  // Custom label rendering function
  // const customLabel = (feature: any) => {
  //   const countryName = feature.properties.name;
  //   const value = feature.value || 0; // Assume value is part of feature; adjust as necessary
  //   return (
  //     <div style={labelStyle}>
  //       <strong>{countryName}</strong>
  //       <p>Value: {value.toLocaleString()}</p>
  //     </div>
  //   );
  // };

  //Styling for the label
  const labelStyle: React.CSSProperties = {
    backgroundColor: "#f0f0f0",
    border: "11px solid #ccc",
    borderRadius: "10px",
    padding: "5px 10px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
    fontSize: "12px",
    color: "#333",
    maxWidth: "100px",
    textAlign: "center",
  };

  return (
    <>
      <ResponsiveChoroplethCanvas
        data={data}
        features={allCountriesGeoJSON?.features}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        //colors="RdBu"
        colors="BuGn"
        domain={[0, 1000000]}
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
        legends={[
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
          },
        ]}
        //tooltip={customLabel}
        tooltip={({ feature }) => {
          console.log("feeee", feature);
          return (
            feature?.value && (
              <div className={style.tooltip}>
                <div className={style.toolImage}>
                  <Image src={toolImg} alt="label" />
                </div>
                <div className={style.toolTxt}>
                  <p> {(feature as any)?.properties?.name}</p>

                  <h3> {formatLargeNumber((feature as any)?.value)}</h3>
                </div>
              </div>
            )
          );
        }}
      />
      <div className={style.zTxt}>
        <p>Map zoom</p>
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
