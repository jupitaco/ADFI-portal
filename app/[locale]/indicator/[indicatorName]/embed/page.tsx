'use client';
import React, { useEffect, useRef, useState } from 'react';
//import style from "./Indicator.module.scss";
import style from '../modals/Modal.module.scss';
import { useParams, useSearchParams } from 'next/navigation';
import {
  decodeFromUrl,
  repParenthesis,
  underscores,
} from '@/app/[locale]/utils/format';
import { useMutation, useQuery } from '@tanstack/react-query';
import { customPublicRequest } from '@/app/[locale]/utils/requestMethods';

import Image from 'next/image';

import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { useArrayFromUrl } from '@/app/[locale]/utils/urlHelpers';
import MultiContinentChart from '@/app/[locale]/indicator/[indicatorName]/modals/MtSmall';

import LogoC from '../logo.png';

interface RegionData {
  region: string;
  color: string;
  data: DataPoint[];
}

interface DataPoint {
  year: number;
  value: number;
}

interface Props {
  data: RegionData[];
  continent: string;
}

interface SearchResult {
  type: 'country' | 'indicator';
  title: string;
}

function Embed() {
  const t = useTranslations('SingleIndicator');

  const selectedItems: any = useArrayFromUrl('locations');
  //console.log("selectedItems <>", selectedItems);

  // const [tags, setTags] = useState<any>([]);
  const [locations, setLocations] = useState<any>(selectedItems || []);
  const [addLocation, setAddLocation] = useState<any>(0);

  const [indicatorInfo, setIndicatorInfo] = useState<any>();
  const [chartData, setChartData] = useState<RegionData[]>([]);

  const [currentLang, setCurrentLang] = useState<any>('english');
  const param = useParams()?.indicatorName.toString();

  const searchParams = useSearchParams();
  const query = searchParams?.get('locations');
  //console.log("query ><", query);

  const indicatorfromUrl = decodeFromUrl(useParams()?.indicatorName.toString());

  const [indicatorParam, setIndicatorParam] = useState('');
  const chartRef = useRef<any>(null);

  // console.log("tags ><", tags);

  const locale = useLocale();
  useEffect(() => {
    if (locale === 'en') {
      setCurrentLang('english');
    } else if (locale === 'fr') {
      setCurrentLang('french');
    } else if (locale === 'pt') {
      setCurrentLang('portuguese');
    }
  }, [locale]);

  const router = useRouter();

  useEffect(() => {
    if (indicatorfromUrl) {
      const convIndicatorName = underscores(indicatorfromUrl);
      const encode = encodeURIComponent(convIndicatorName);
      const rep = repParenthesis(encode);
      setIndicatorParam(rep === 'population' ? 'Population' : rep);
    }
  }, [indicatorfromUrl]);

  //fetch data for africa
  const afrQuery = useQuery({
    queryKey: ['afrQuery', indicatorParam],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/indicator/africa/aggregate?indicatorName=${
            indicatorParam || ' '
          }`,
        )
        .then((res: any) => {
          return res?.data;
        }),
  });

  function transformDataOptimized(
    data: { totalValue: number; year: string }[],
  ): {
    region: string;
    color: string;
    data: { year: number; countryName: string; value: number }[];
  }[] {
    if (!Array.isArray(data)) {
      console.error('Error: Input data is not an array.');
      return [];
    }

    const filteredData = data.filter(
      (item) => typeof item.year === 'string' && !isNaN(Number(item.year)),
    );

    const groupedData: { [key: string]: number } = {};
    for (let i = 0; i < filteredData.length; i++) {
      const item = filteredData[i];
      const year = Number(item.year);
      groupedData[year] = (groupedData[year] || 0) + item.totalValue;
    }

    const transformedData: {
      region: string;
      color: string;
      data: { year: number; countryName: string; value: number }[];
    } = {
      region:
        locale === 'pt' ? 'África' : locale === 'fr' ? 'Afrique' : 'Africa',
      color: '#367347',
      data: [],
    };

    for (const year in groupedData) {
      transformedData.data.push({
        year: Number(year),
        countryName:
          locale === 'pt' ? 'África' : locale === 'fr' ? 'Afrique' : 'Africa',
        value: groupedData[year],
      });
    }

    return [transformedData];
  }
  const regionTr =
    locale === 'pt' ? 'África' : locale === 'fr' ? 'Afrique' : 'Africa';

  useEffect(() => {
    const africaData: any = transformDataOptimized(afrQuery?.data);
    //console.log("africaData", africaData);

    locations.length < 1 && setChartData(africaData || []);
  }, [afrQuery?.data, locations.length]);

  interface YearData2 {
    [year: string]: string;
  }

  interface CategoryData {
    years: YearData2;
  }

  const colors = [
    '#367347', // green
    '#DE7D1E', // orange
    '#397DC1', // skyblue
    '#b941f1', // purple
    '#AE2A2A', //reddish brown
  ]; // Add more colors as needed

  function transformStrValue(value: string | number | null): number | null {
    // If value is null, return null
    if (value === null) return null;

    if (Number.isNaN(value)) {
      return null;
    }

    // If value is already a number, return it
    if (typeof value === 'number') return value;

    // If value is a string
    if (typeof value === 'string') {
      // Remove any non-numeric characters except decimal points and minus signs
      const cleanedValue = value.replace(/[^0-9.-]/g, '');

      // Parse the cleaned string to a float
      const parsedValue = parseFloat(cleanedValue);

      // Return null if parsing resulted in NaN, otherwise return the parsed number
      return isNaN(parsedValue) ? null : parsedValue;
    }

    return null;
  }

  // transform line chart data function
  function trLineData(inputData: any, colors: any) {
    // Shuffle the colors array to ensure unique colors are assigned
    //const shuffledColors = shuffleArray([...colors]);
    let colorIndex = 0;

    return inputData.map((countryData: any) => {
      const color = colors[colorIndex];
      colorIndex = (colorIndex + 1) % colors.length;

      // Transform the data into the required format
      const transformMData = Object.entries(countryData.data)
        .map(([year, value]: [string, any]) => {
          const parsedYear = parseInt(year, 10);

          // Skip this entry if the year is NaN
          if (Number.isNaN(parsedYear)) {
            return null; // Return null for invalid entries
          }

          return {
            year: parsedYear,
            value: transformStrValue(value),
          };
        })
        .filter((item) => item !== null); // Filter out null entries

      // Remove all years with null values
      const filteredData = transformMData.filter((item) => item.value !== null);

      return {
        region:
          locale === 'pt'
            ? countryData.portuguese
            : locale === 'fr'
            ? countryData.french
            : countryData.country,
        color: color,
        data: filteredData,
      };
    });
  }

  function sortDataByYear(
    data: {
      region: string;
      color: string;
      data: { year: number; value: number }[];
    }[],
  ) {
    return data.map((item) => {
      // Sort the `data` array by the `year` property
      const sortedData = item.data.sort((a, b) => a.year - b.year);

      // Return the object with the sorted `data` array
      return {
        ...item,
        data: sortedData,
      };
    });
  }
  const chartObj = {
    indicatorName: indicatorfromUrl
      ? underscores(indicatorfromUrl === 'atms' ? 'ATMs' : indicatorfromUrl)
      : 'Population',
    countryList: locations,
  };

  // console.log("indi title", underscores(indicatorfromUrl));

  const chartsMutation = useMutation({
    mutationFn: async () =>
      customPublicRequest?.post(
        `adfistreamone/values/for-each-year/arranged/country-and-region`,
        chartObj,
      ),
    onError: (err: any) => {
      console.log('err', err);
    },
    onSuccess: (res: any) => {
      const lineData = trLineData(res?.data, colors);
      console.log('ress>>', res?.data);

      const sortedData: any = sortDataByYear(lineData);
      lineData[0]?.data && setChartData(sortedData);

      //console.log("barData", barData);
      //2022
      //Mobile phone ownership
      //47.38
    },
  });

  useEffect(() => {
    chartsMutation.mutate();
  }, [addLocation, locations.length]);

  const indicatorInfoQuery = useQuery({
    queryKey: ['indicatorInfo', indicatorParam],
    queryFn: async () =>
      await customPublicRequest
        .get(
          `adfistreamone/find-indicator-description/description/${indicatorParam}`,
        )
        .then((res: any) => {
          return res?.data;
        }),
    enabled: !!indicatorParam,
  });

  useEffect(() => {
    setIndicatorInfo(indicatorInfoQuery?.data || '');
  }, [indicatorInfoQuery?.data]);
  //console.log("indi info <<", indicatorInfo); // ------

  return (
    <>
      <div className={style.container}>
        <div className={style.overlay2}></div>
        <div className={style.modal}>
          {/* <div className={style.top}>
            <h3>{t("title")}</h3>
          </div> */}
          <div className={style.shareContent}>
            <div className={style.shareChart}>
              <div className={style.chLogo}>
                <Image src={LogoC} alt='logo' />
              </div>
              <p
                style={{
                  textAlign: 'center',
                  fontSize: '.85rem',
                  color: '#367347',
                  fontWeight: '500',
                }}
              >
                {locale === 'fr'
                  ? indicatorInfo?.french_indicator_name
                  : locale === 'pt'
                  ? indicatorInfo?.portuguese_indicator_name
                  : indicatorfromUrl}
              </p>

              {chartData && (
                <MultiContinentChart chartData={chartData} isLoading={false} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Embed;
