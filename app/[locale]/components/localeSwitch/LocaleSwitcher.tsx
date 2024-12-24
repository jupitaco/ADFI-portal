import { routing } from "@/i18n/routing";
//import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
import CustomSwitcherSelect from "./CustomSwitcherSelect";

export default function LocaleSwitcher() {
  const locale = useLocale();

  return (
    <div>
      {/* <Globe className="h-4 w-4 text-muted-foreground" /> */}
      <CustomSwitcherSelect defaultValue={locale} label="Select a locale">
        {routing.locales.map((cur) => (
          <option key={cur} value={cur}>
            {cur}
          </option>
        ))}
      </CustomSwitcherSelect>
    </div>
  );
}
