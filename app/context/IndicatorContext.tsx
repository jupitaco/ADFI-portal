"use client";
import React, { createContext, useState, ReactNode, useEffect } from "react";

interface IndicatorState {
  title: string;
}

const indicatorTitleString =
  typeof window !== "undefined"
    ? localStorage.getItem("selectedIndicator")
    : null;
const indicator = indicatorTitleString ? indicatorTitleString : null;

const INITIAL_STATE: IndicatorState = {
  title: indicator || "",
};

export const IndicatorContext = createContext<
  [IndicatorState, React.Dispatch<React.SetStateAction<IndicatorState>>]
>([INITIAL_STATE, () => {}]);

interface IndicatorContextProviderProps {
  children: ReactNode;
}

export const IndicatorContextProvider: React.FC<
  IndicatorContextProviderProps
> = ({ children }) => {
  const [indicatorState, setIndicatorState] =
    useState<IndicatorState>(INITIAL_STATE);

  useEffect(() => {
    window.localStorage.setItem("selectedIndicator", indicatorState?.title);
  }, [indicatorState.title]);

  return (
    <IndicatorContext.Provider value={[indicatorState, setIndicatorState]}>
      {children}
    </IndicatorContext.Provider>
  );
};
