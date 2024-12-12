'use client';
import { handleScroll } from '@/lib/utils';
import React from 'react';

const PageTabBtns = ({ data }: { data: { id: string; title: string }[] }) => {
  return (
    <>
      {data?.map(({ id, title }) => (
        <a
          key={id}
          href={id}
          className='border border-grayish-200 bg-grayish-150 p-2'
          onClick={(e) => handleScroll(e, id)}
        >
          {title}
        </a>
      ))}
    </>
  );
};

export default PageTabBtns;
