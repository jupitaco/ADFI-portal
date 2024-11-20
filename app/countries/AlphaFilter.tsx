import React from "react";

const AlphabetFilter = ({ titles, activeLetter, onLetterClick }: any) => {
  // Extract first letters and remove duplicates
  const uniqueFirstLetters = Array.from(
    new Set(titles.map((title: any) => title.charAt(0).toUpperCase()).sort())
  );

  // Add "All" option at the beginning
  const letters = ["All", ...uniqueFirstLetters];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-700 mb-4">
        Countries & Regions
      </h1>
      <p className="text-gray-600 mb-8">
        Explore country and regional data by searching for specific locations or
        selecting from the alphabetical list below.
      </p>

      <div className="flex flex-wrap gap-2 items-center">
        {letters.map((letter: any) => (
          <button
            key={letter}
            onClick={() => onLetterClick(letter)}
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
          <div className="relative">
            <input
              type="text"
              placeholder="Search for country or region..."
              className="pl-10 pr-4 py-2 border rounded-md w-64 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlphabetFilter;
