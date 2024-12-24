import React, { useState } from "react";
import { X } from "lucide-react";

const MultiTagInput = () => {
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");
  const TAG_LIMIT = 2;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim() && tags.length < TAG_LIMIT) {
      e.preventDefault();
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };

  const removeTag = (indexToRemove: number) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const clearAll = () => setTags([]);

  return (
    <div className="w-full max-w-2xl border rounded-lg p-2 bg-white relative">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <div
            key={index}
            className="flex items-center gap-1 bg-green-700 text-white px-3 py-1 rounded-md"
          >
            <span>{tag}</span>
            <button
              onClick={() => removeTag(index)}
              className="hover:bg-green-800 rounded-full p-0.5"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {tags.length < TAG_LIMIT && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search for indicators, compare countries or regions..."
            className="flex-1 min-w-[300px] outline-none"
          />
        )}
      </div>
      {tags.length > 0 && (
        <button onClick={clearAll} className="absolute right-3 top-3">
          <X size={20} className="text-gray-500 hover:text-gray-700" />
        </button>
      )}
    </div>
  );
};

export default MultiTagInput;
