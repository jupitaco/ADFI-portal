"use client";
import React, { useState } from "react";
import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import data from "@/app/utils/data/africanCodes.json";
import countries from "@/app/utils/data/world_countries.json";
import africanCountryCodes from "@/app/utils/data/africanCodes.json";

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

  //   const customLabel = (feature: any) => (
  //     <div style={labelStyle}>
  //       <strong>{feature.properties.name}</strong>
  //       <p>Value: {feature.value?.toLocaleString()}</p>
  //     </div>
  //   );
  // Custom label rendering function
  const customLabel = (feature: any) => {
    const countryName = feature.properties.name;
    const value = feature.value || 0; // Assume value is part of feature; adjust as necessary
    return (
      <div style={labelStyle}>
        <strong>{countryName}</strong>
        <p>Value: {value.toLocaleString()}</p>
      </div>
    );
  };

  // Styling for the label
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
        features={africanCountries?.features}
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
        tooltip={(e) => {}}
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
      />

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          background: "#fff",
        }}
      >
        <button onClick={increaseScale}>+</button>
        <button onClick={decreaseScale}>-</button>
      </div>
    </>
  );
};

export default MapOne;
