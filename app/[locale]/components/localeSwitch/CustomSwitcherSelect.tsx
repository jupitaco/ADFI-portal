"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Locale, routing, usePathname, useRouter } from "@/i18n/routing";
import { useParams } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  defaultValue: string;
  label: string;
};

export default function CustomSwitcherSelect({ defaultValue, label }: Props) {
  const router = useRouter();

  const pathname = usePathname();
  const params = useParams();

  function onSelectChange(nextLocale: string) {
    router.replace(
      // @ts-expect-error -- TypeScript will validate that only known `params`
      // are used in combination with a given `pathname`. Since the two will
      // always match for the current route, we can skip runtime checks.
      { pathname, params },
      { locale: nextLocale as Locale }
    );
  }
  const langs = [
    {
      name: "English",
      locale: "en",
    },
    {
      name: "French",
      locale: "fr",
    },
    {
      name: "Portuegese",
      locale: "pt",
    },
  ];
  // console.log("routing.locales", routing);

  return (
    <Select defaultValue={defaultValue} onValueChange={onSelectChange}>
      <SelectTrigger
        style={{ fontSize: "0.91em" }}
        className="border-none bg-transparent focus:ring-0 focus:ring-offset-0 mr-1 "
        aria-label={label}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="font-light">
        {langs.map((lang) => (
          <SelectItem key={lang.locale} value={lang.locale}>
            {lang.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
