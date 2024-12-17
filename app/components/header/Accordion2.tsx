import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import style from "./Header.module.scss";
import Link from "next/link";

const AccordionTwo = ({ title, description, children, toggleMenu }: any) => {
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
          <Link href="/data-overview" onClick={toggleMenu}>
            {" "}
            <p>DFI Data Overview</p>
          </Link>
          {/* <Link href="/data-overview" onClick={toggleMenu}>
          <p>Metrics Directory</p></Link> */}
          <Link href="/caseStudies" onClick={toggleMenu}>
            <p>Case Studies & Reports</p>
          </Link>
          {/* <p>FAQs</p> */}
          <Link href="/how-to-guide" onClick={toggleMenu}>
            <p>How-to Guide</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccordionTwo;
