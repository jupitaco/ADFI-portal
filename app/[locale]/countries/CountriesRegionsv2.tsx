import React, { useState, useEffect } from "react";

interface Article {
  attributes: {
    title: string;
  };
}

interface JsonApiResponse {
  data: Article[];
}

interface GroupedTitles {
  [key: string]: string[];
}

const CountriesRegions: React.FC = () => {
  const [titles, setTitles] = useState<string[]>([]);
  const [activeLetter, setActiveLetter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    fetch("https://adfiportal.online/jsonapi/node/countries_regions")
      .then((response) => response.json())
      .then((data: JsonApiResponse) => {
        const cleanedTitles = data.data
          .map((item) =>
            item.attributes.title
              .replace(/[-–].*$/, "")
              .replace(/\d+/g, "")
              .replace(/[^\w\s]/g, "")
              .trim()
          )
          .filter((value, index, self) => self.indexOf(value) === index)
          .sort();

        setTitles(cleanedTitles);
      })
      .catch((error) => console.error("Error fetching titles:", error));
  }, []);

  const uniqueFirstLetters = Array.from(
    new Set(titles.map((title) => title.charAt(0).toUpperCase()).sort())
  );

  const letters = ["All", ...uniqueFirstLetters];

  const filteredTitles = titles
    .filter(
      (title) =>
        activeLetter === "All" || title.charAt(0).toUpperCase() === activeLetter
    )
    .filter((title) => title.toLowerCase().includes(searchQuery.toLowerCase()));

  const groupedTitles = filteredTitles.reduce<GroupedTitles>((acc, title) => {
    const firstLetter = title.charAt(0).toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(title);
    return acc;
  }, {});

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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for country or region..."
            className="px-4 py-2 border rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>
      {Object.keys(groupedTitles).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedTitles).map(([letter, titles]) => (
            <div key={letter}>
              <h3 className="text-xl font-semibold mb-3 text-gray-700">
                {letter}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {titles.map((title) => (
                  <div
                    key={title}
                    className="bg-white shadow-md rounded-md p-4"
                  >
                    <h3 className="text-lg font-medium">{title}</h3>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="italic text-gray-500 text-center">No results found</p>
      )}
    </div>
  );
};

export default CountriesRegions;
