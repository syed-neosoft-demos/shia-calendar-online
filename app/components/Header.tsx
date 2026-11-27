import { Languages } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { isLocale, languages } from "../i18n/config";

const Header = () => {
  const { text, locale, setLocale } = useLanguage();
  return (
    <header className="bg-gray-900 my-5 p-4 sm:p-6 border border-gray-800 rounded-lg w-full min-h-28 flex flex-wrap items-center justify-between gap-4">
      <h1 className="min-w-0 min-h-18 sm:min-h-0 flex items-center font-bold text-2xl sm:text-3xl">{text("title")}</h1>
      <label className="flex items-center gap-2 shrink-0">
        <Languages size={20} aria-hidden="true" />
        <span className="sr-only">{text("language")}</span>
        <select
          value={locale}
          onChange={(event) => { if (isLocale(event.target.value)) setLocale(event.target.value); }}
          className="language-select bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 w-36 h-11 text-base focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          {languages.map((language) => <option key={language.code} value={language.code} lang={language.code}>{language.name}</option>)}
        </select>
      </label>
    </header>
  );
};

export default Header;
