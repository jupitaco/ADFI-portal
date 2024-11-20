import axios from "axios";

import React, { useState, useEffect } from "react";

const CountriesRegions = () => {
  const [titles, setTitles] = useState([]);
  const [activeLetter, setActiveLetter] = useState("All");

  useEffect(() => {
    fetch("https://adfiportal.online/jsonapi/node/countries_regions")
      .then((response) => response.json())
      .then((data) => {
        const cleanedTitles = data.data
          .map((item: any) => {
            // Remove years, special characters, and trim whitespace
            return item.attributes.title
              .replace(/[-–].*$/, "") // Remove everything after dash
              .replace(/\d+/g, "") // Remove numbers
              .replace(/[^\w\s]/g, "") // Remove special characters
              .trim();
          })
          // Remove duplicates using Set
          .filter(
            (value: any, index: any, self: any) => self.indexOf(value) === index
          )
          .sort();

        setTitles(cleanedTitles);
      })
      .catch((error) => console.error("Error fetching titles:", error));
  }, []);

  const uniqueFirstLetters = Array.from(
    new Set(titles.map((title: any) => title.charAt(0).toUpperCase()).sort())
  );

  const letters = ["All", ...uniqueFirstLetters];

  const filteredTitles =
    activeLetter === "All"
      ? titles
      : titles.filter(
          (title: any) => title.charAt(0).toUpperCase() === activeLetter
        );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Countries & Regions</h1>
      <p className="text-gray-600 mb-6">
        Explore country and regional data by searching for specific locations or
        selecting from the alphabetical list below.
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {letters.map((letter) => (
          <button
            key={letter}
            onClick={() => setActiveLetter(letter)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors
              ${
                activeLetter === letter
                  ? "bg-green-700 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            {letter}
          </button>
        ))}
        <div className="ml-auto">
          <input
            type="text"
            placeholder="Search for country or region..."
            className="px-4 py-2 border rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filteredTitles.map((title) => (
          <div key={title} className="bg-white shadow-md rounded-md p-4">
            <h3 className="text-lg font-medium">{title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountriesRegions;
