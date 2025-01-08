import React, { useState } from "react";
import style from "./Drop.module.scss";
import Image from "next/image";

import drop from "./assets/drop.svg";
import { useTranslations } from "next-intl";

interface DropdownProps {
  value: string;
  content: string;
  options: Array<string>;
  option: string;
  currentDrop: string;
  filters: any;
  setFilters: any;
  setCurrentDrop: (option: string) => void;
  setActualDrop: (option: string) => void;
  handleFilterChange: any;
}

const Dropdown = ({
  value,
  content,
  options,
  option,
  currentDrop,
  setCurrentDrop,
  setActualDrop,
  filters,
  setFilters,
  handleFilterChange,
}: DropdownProps) => {
  // const [open, setOpen] = useState(false);

  //console.log("option", option);

  const handleDrop = () => {
    console.log("currentDrop ?", value);
    if (currentDrop === value) {
      setActualDrop(value);
      setCurrentDrop("");
    } else {
      setCurrentDrop(value);
    }
  };

  const handleOpt = (option: string) => {
    if (value === "Type") {
      setFilters({
        ...filters,
        type: option,
      });
    } else if (value === "Publisher") {
      setFilters({
        ...filters,
        publisher: option,
      });
    } else if (value === "Sector") {
      setFilters({
        ...filters,
        sector: option,
      });
    }

    handleDrop();
  };

  const t = useTranslations("Case studies");

  return (
    <>
      <div className={style.container}>
        <div
          className={style.trigger}
          onClick={(e) => {
            e.stopPropagation(); // Prevent event propagation
            handleDrop();
          }}
        >
          <p>{option || value}</p>
          <Image src={drop} alt="drop" />
        </div>
        {currentDrop === value && (
          <div
            className={
              content === "Regular"
                ? style.dropContentReg
                : style.dropContentMulti
            }
          >
            {/* {content === "Multi" && (
              <div className={style.searchBox}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_7854_8857)">
                    <path
                      d="M14.6667 14.6668L13.3333 13.3335M7.66668 14.0002C8.49838 14.0002 9.32194 13.8363 10.0903 13.5181C10.8587 13.1998 11.5569 12.7333 12.145 12.1452C12.7331 11.5571 13.1996 10.8589 13.5179 10.0905C13.8362 9.3221 14 8.49853 14 7.66683C14 6.83512 13.8362 6.01156 13.5179 5.24317C13.1996 4.47477 12.7331 3.77659 12.145 3.18849C11.5569 2.60038 10.8587 2.13387 10.0903 1.81559C9.32194 1.49731 8.49838 1.3335 7.66668 1.3335C5.98697 1.3335 4.37606 2.00076 3.18833 3.18849C2.0006 4.37622 1.33334 5.98713 1.33334 7.66683C1.33334 9.34653 2.0006 10.9574 3.18833 12.1452C4.37606 13.3329 5.98697 14.0002 7.66668 14.0002Z"
                      stroke="#525252"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_7854_8857">
                      <rect width="16" height="16" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                <input
                  type="text"
                  placeholder="Search "
                  // value={searchQuery}
                  // onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )} */}
            {options.map((option, i) => (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  //handleOpt(option);
                  handleFilterChange(value.toLowerCase(), option);
                  handleDrop();
                }}
                className={style.dropItem}
              >
                {options[0] === "Reports"
                  ? t(`typeOptions.${i}`)
                  : options[0] === "AFDB"
                  ? t(`pbOptions.${i}`)
                  : t(`secOptions.${i}`)}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dropdown;
