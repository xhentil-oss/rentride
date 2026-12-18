import React from "react";
import AL from "country-flag-icons/react/3x2/AL";
import GB from "country-flag-icons/react/3x2/GB";
import DE from "country-flag-icons/react/3x2/DE";
import IT from "country-flag-icons/react/3x2/IT";
import FR from "country-flag-icons/react/3x2/FR";
import ES from "country-flag-icons/react/3x2/ES";
import PL from "country-flag-icons/react/3x2/PL";
import CZ from "country-flag-icons/react/3x2/CZ";
import IL from "country-flag-icons/react/3x2/IL";

// SVG flags (emoji flags render as plain letters on Windows desktops).
const FLAGS: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  sq: AL, en: GB, de: DE, it: IT, fr: FR, es: ES, pl: PL, cs: CZ, he: IL,
};

/** Small 3:2 flag for a site language. Decorative: the label sits next to it. */
export default function LangFlag({ lang, className = "w-4 h-auto" }: { lang: string; className?: string }) {
  const Flag = FLAGS[lang];
  if (!Flag) return null;
  return <Flag aria-hidden="true" focusable="false" className={`${className} shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(255,255,255,0.15)]`} />;
}
