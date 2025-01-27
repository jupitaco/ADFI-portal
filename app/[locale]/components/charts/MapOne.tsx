"use client";
import React, { useState } from "react";
import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import data from "@/app/[locale]/utils/data/africanCodes.json";
import countries from "@/app/[locale]/utils/data/world_countries.json";
import africanCountryCodes from "@/app/[locale]/utils/data/africanCodes.json";
//import sampleJSON from "@/app/[locale]/utils/data/saample.json";
import toolImg from "./tool.svg";

import style from "./Charts.module.scss";
import Image from "next/image";
import { formatLargeNumber } from "@/app/[locale]/utils/format";
import { CircularProgress } from "@mui/material";

const MapOne = (props: any) => {
  //const [tooltipContent, setTooltipContent] = useState("");
  // function getAfricanCountries(geojsonData: any) {
  //   // List of ISO codes for African countries

  //   // Filter the GeoJSON data by checking if the country's ISO code is in the list
  //   return {
  //     type: "FeatureCollection",
  //     features: geojsonData.features.filter((country: { id: string }) =>
  //       africanCountryCodes.includes(country.id)
  //     ),
  //   };
  // }

  // const allCountriesGeoJSON = countries;
  // const africanCountries = getAfricanCountries(allCountriesGeoJSON);
  function isWidthLessThanOrEqual500() {
    return window.innerWidth <= 500;
  }
  function isWidthLessThanOrEqual1024() {
    return window.innerWidth <= 1024;
  }
  //const [projectionScale, setProjectionScale] = useState(366);
  const [projectionScale, setProjectionScale] = useState(
    isWidthLessThanOrEqual500() ? 255 : 366
  );

  //console.log("mapdata", props?.mapData);
  console.log("500>?", isWidthLessThanOrEqual500());

  // Scale
  const increaseScale = () => {
    setProjectionScale((prevScale) => prevScale + 25);
  };
  const decreaseScale = () => {
    setProjectionScale((prevScale) => Math.max(25, prevScale - 25)); // Prevents scale from going below 5
  };

  console.log("values", props?.mapData?.features);

  // function extractMinMaxValues(features: any): {
  //   minValue: number | null;
  //   maxValue: number | null;
  // } {
  //   // Filter objects that have a value property and extract those values
  //   const values = features
  //     .filter(
  //       (feature: any) =>
  //         "value" in feature && typeof feature.value === "number"
  //     )
  //     .map((feature: any) => feature.value as number);

  //   // If no values found, return null for both
  //   if (values.length === 0) {
  //     return { minValue: null, maxValue: null };
  //   }

  //   return {
  //     minValue: Math.min(...values),
  //     maxValue: Math.max(...values),
  //   };
  // }

  function extractMinMaxValues(features: any): {
    minVal: number | null;
    maxVal: number | null;
  } {
    // console.log(
    //   "🚀 Starting value extraction with features:",
    //   features?.length,
    //   "items"
    // );

    // //Log features with values
    // console.log(
    //   "📊 Features with values:",
    //   features &&
    //     features
    //       .filter((f: any) => "value" in f)
    //       .map((f: any) => ({ id: f.id, value: f.value }))
    // );

    // Filter and convert values
    const values =
      features &&
      features
        .filter((feature: any) => {
          const hasValue = "value" in feature && feature.value !== "";
          // if (!hasValue) {
          //   console.log("⚠️ Skipping feature:", {
          //     id: feature.id,
          //     reason: "No value or empty value",
          //   });
          // }
          return hasValue;
        })
        .map((feature: any) => {
          // console.log("🔄 Processing feature:", {
          //   id: feature.id,
          //   originalValue: feature.value,
          //   valueType: typeof feature.value,
          // });

          // Convert string to number if necessary
          const numValue =
            typeof feature.value === "string"
              ? parseFloat(feature.value)
              : feature.value;

          // console.log("➡️ Converted value:", {
          //   id: feature.id,
          //   originalValue: feature.value,
          //   convertedValue: numValue,
          //   isValid: !isNaN(numValue),
          // });

          return numValue;
        })
        .filter((value: any) => {
          const isValid = !isNaN(value);
          if (!isValid) {
            console.log("❌ Invalid numeric value detected:", value);
          }
          return isValid;
        });

    //console.log("📝 Final processed values:", values);

    // If no valid values found, return null for both
    if (values?.length === 0) {
      console.log("⚠️ No valid values found, returning null");
      return { minVal: null, maxVal: null };
    }

    const result = {
      minVal: values && Math.min(...values),
      maxVal: values && Math.max(...values),
    };

    //console.log("✅ Final result:", result);

    return result;
  }

  // const minValue = 500;
  // const maxValue = 30000000;
  // const minValue = Math.floor(Math.min(...allValues) / 10) * 10;
  // const maxValue = Math.ceil(Math.max(...allValues) / 10) * 10;
  //console.log("🏁 Starting min/max extraction");
  const result = extractMinMaxValues(props?.mapData?.features);
  console.log("🎯 Final output:", result);

  // function cleanGeoJSONValues(geoJSON: any) {
  //   // Create a deep copy to avoid mutating the original data
  //   const cleanedData = JSON.parse(JSON.stringify(geoJSON));

  // GeoJSON types
  interface GeoJSONFeature {
    type: "Feature";
    properties: {
      name: string;
      [key: string]: any;
    };
    geometry: {
      type: string;
      coordinates: number[][][];
    };
    id: string;
    value?: string | null;
  }

  // Type for array of features
  type GeoJSONFeatureArray = GeoJSONFeature[];

  function cleanGeoJSONValues(
    features: GeoJSONFeatureArray
  ): GeoJSONFeatureArray {
    // Create a deep copy to avoid mutating the original data
    const cleanedFeatures: GeoJSONFeatureArray = JSON.parse(
      JSON.stringify(features)
    );

    // Process each feature in the array
    return cleanedFeatures.map((feature) => {
      // Create a new object without the value property if it's null or undefined
      const featureClone: GeoJSONFeature = { ...feature };
      if (featureClone.value === null || featureClone.value === undefined) {
        delete featureClone.value;
      }
      return featureClone;
    });
  }
  const cleanedGeoJSON = cleanGeoJSONValues(props?.mapData?.features);
  // console.log("reg", props?.mapData?.features);

  // console.log("cleanedGeoJSON", cleanedGeoJSON);

  function removeSpecialCharacters(input: any) {
    if (typeof input !== "string") {
      return input; // If it's not a string, return it as is.
    }
    return input.replace(/[^0-9.]/g, "");
  }

  const legendsArr: any = !isWidthLessThanOrEqual500()
    ? [
        {
          anchor: "right",
          direction: "column",
          justify: true,
          translateX: isWidthLessThanOrEqual1024() ? -10 : -100,
          translateY: isWidthLessThanOrEqual1024() ? -170 : -40,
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
        //features={allCountriesGeoJSON?.features}
        features={cleanedGeoJSON}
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
        domain={[
          //result.minVal ? result.minVal : 0,
          0,
          result.maxVal ? result.maxVal : 0,
        ]}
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

                  <h3>
                    {" "}
                    {/* {
                      formatLargeNumber((feature as any)?.value)
                    } */}
                    {feature && feature?.value?.toString().includes("%")
                      ? removeSpecialCharacters((feature as any)?.value) + "%"
                      : formatLargeNumber((feature as any)?.value)}
                  </h3>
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
