"use client";
import { handleScroll } from "@/lib/utils";
import { useTranslations } from "next-intl";
import React from "react";

const PageTabBtns = ({ data }: any) => {
  const t = useTranslations("HowtoGuide");
  return (
    <>
      {data?.map((tab: any, i: number) => (
        <a
          key={tab.id}
          href={tab.id}
          className="border border-grayish-200 bg-grayish-150 p-2 font-normal text-sm"
          onClick={(e) => handleScroll(e, tab.id)}
        >
          {/* {t(`tabs.${i}.title`)} */}
          {tab.title}
        </a>
      ))}
    </>
  );
};

export default PageTabBtns;
