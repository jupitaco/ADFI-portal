"use client";
import { capitalizeWords } from "@/app/[locale]/utils/format";
import { Minus, Plus } from "lucide-react";
import { ReactNode, useState } from "react";

const AccordionComponent = ({
  data,
  className,
  containerClassName,
}: {
  data: { id: number; question: string; answer: string | ReactNode }[];
  className?: string;
  containerClassName?: string;
}) => {
  const [selected, setSelected] = useState<{ [key: number]: boolean }>({});

  const toggle = (id: number) => {
    setSelected((prev) => ({ [id]: !prev[id] }));
  };

  return (
    <div className={`${className} `}>
      <ul className="flex flex-wrap justify-between gap-y-4 ">
        {data?.map(({ id, question, answer }) => (
          <li
            key={id}
            className={` w-full cursor-pointer ${containerClassName} `}
          >
            <div
              className="flex justify-between gap-3 bg-grayish-250 p-5 "
              onClick={() => toggle(id)}
            >
              <p
                className={` font-medium !text-pryColor text-base`}
                style={{ fontWeight: 500 }}
              >
                {capitalizeWords(question)}
              </p>
              <span>{selected[id] ? <Minus /> : <Plus />}</span>
            </div>
            {selected[id] && (
              <div className="text-base mt-6 overflow-auto">{answer}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AccordionComponent;
