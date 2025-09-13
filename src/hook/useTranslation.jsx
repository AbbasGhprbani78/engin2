import fa from "../i18n/fa.json";
import en from "../i18n/en.json";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";

const dictionaries = { fa, en };
const DEFAULT_LOCALE = "fa";
const STORAGE_KEY = "app_lang";

export function useTranslation() {
  const location = useLocation();
  const navigate = useNavigate();

  const pathParts = location.pathname.split("/");
  const langPart = pathParts[1];

  const [locale, setLocale] = useState(() =>
    langPart in dictionaries
      ? langPart
      : localStorage.getItem(STORAGE_KEY) || DEFAULT_LOCALE
  );

  useEffect(() => {
    if (!(langPart in dictionaries)) {
      const storedLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LOCALE;
      navigate(`/${storedLang}${location.pathname}`, { replace: true });
      setLocale(storedLang);
    } else {
      localStorage.setItem(STORAGE_KEY, langPart);
      setLocale(langPart);
    }
  }, [langPart, location.pathname, navigate]);

  const getNestedValue = (obj, key) =>
    key.split(".").reduce((acc, k) => acc?.[k], obj);

  const t = useMemo(
    () =>
      (key, fallback = key) =>
        getNestedValue(dictionaries[locale], key) ?? fallback,
    [locale]
  );

  return { t, locale };
}
