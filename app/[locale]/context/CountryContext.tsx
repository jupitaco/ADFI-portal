"use client";
import { useLocale } from "next-intl";
import React, { createContext, useState, ReactNode, useEffect } from "react";

interface CountryState {
  en: string;
  fr: string;
  pt: string;
}

const countryString =
  typeof window !== "undefined"
    ? localStorage.getItem("selectedCountry")
    : null;

const country = countryString ? JSON.parse(countryString) : null;

const INITIAL_STATE: any = {
  en: country?.en || "",
  fr: country?.fr || "",
  pt: country?.pt || "",
};

export const CountryContext = createContext<
  [CountryState, React.Dispatch<React.SetStateAction<CountryState>>]
>([INITIAL_STATE, () => {}]);

interface CountryContextProviderProps {
  children: ReactNode;
}

export const CountryContextProvider: React.FC<CountryContextProviderProps> = ({
  children,
}) => {
  const [CountryState, setCountryState] = useState<CountryState>(INITIAL_STATE);
  const locale = useLocale();

  // useEffect(() => {
  //   window.localStorage.setItem(
  //     "selectedCountry",
  //     JSON.stringify(CountryState)
  //   );
  // }, [CountryState, locale]);

  return (
    <CountryContext.Provider value={[CountryState, setCountryState]}>
      {children}
    </CountryContext.Provider>
  );
};
