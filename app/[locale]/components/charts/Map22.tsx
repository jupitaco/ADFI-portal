"use client";
import React, { useState } from "react";
import { ResponsiveChoropleth } from "@nivo/geo";
import data from "@/app/[locale]/utils/data/africanCodes.json";
import countries from "@/app/[locale]/utils/data/world_countries.json";
import africanCountryCodes from "@/app/[locale]/utils/data/africanCodes.json";

import style from "./Charts.module.scss";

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

//const [projectionScale, setProjectionScale] = useState(326);

// no chart will be rendered.
// website examples showcase many properties,
// you'll often use just a few of them.
const Map22 = (props: any) => (
  <ResponsiveChoropleth
    data={data}
    features={allCountriesGeoJSON?.features}
    margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
    colors="nivo"
    domain={[0, 1000000]}
    unknownColor="#666666"
    label="properties.name"
    valueFormat=".2s"
    projectionTranslation={[0.5, 0.5]}
    projectionRotation={[0, 0, 0]}
    enableGraticule={true}
    graticuleLineColor="#dddddd"
    borderWidth={0.5}
    borderColor="#152538"
    // defs={[
    //   {
    //     id: "dots",
    //     type: "patternDots",
    //     background: "inherit",
    //     color: "#38bcb2",
    //     size: 4,
    //     padding: 1,
    //     stagger: true,
    //   },
    //   {
    //     id: "lines",
    //     type: "patternLines",
    //     background: "inherit",
    //     color: "#eed312",
    //     rotation: -45,
    //     lineWidth: 6,
    //     spacing: 10,
    //   },
    //   {
    //     id: "gradient",
    //     type: "linearGradient",
    //     colors: [
    //       {
    //         offset: 0,
    //         color: "#000",
    //       },
    //       {
    //         offset: 100,
    //         color: "inherit",
    //       },
    //     ],
    //   },
    // ]}
    // fill={[
    //   {
    //     match: {
    //       id: "CAN",
    //     },
    //     id: "dots",
    //   },
    //   {
    //     match: {
    //       id: "CHN",
    //     },
    //     id: "lines",
    //   },
    //   {
    //     match: {
    //       id: "ATA",
    //     },
    //     id: "gradient",
    //   },
    // ]}
    legends={[
      {
        anchor: "bottom-left",
        direction: "column",
        justify: true,
        translateX: 20,
        translateY: -100,
        itemsSpacing: 0,
        itemWidth: 94,
        itemHeight: 18,
        itemDirection: "left-to-right",
        itemTextColor: "#444444",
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
  />
);

export default Map22;
