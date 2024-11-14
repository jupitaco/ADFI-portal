import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import style from "./Header.module.scss";

const AccordionTwo = ({ title, description, children }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={style.accMain}>
      <button
        onClick={toggleExpansion}
        className="flex items-center w-full py-4 px-6 focus:outline-none pl-0"
      >
        <span className="pr-2">More</span>
        <ChevronDown
          className={`transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`}
          size={16}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="pl-6 pr-6 pt-2 pb-2">
          <p>DFI Data Overview</p>
          <p>Metrics Directory</p>
          <p>Case Studies & Reports</p>
          {/* <p>FAQs</p> */}
          <p>How-to Guide</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionTwo;
