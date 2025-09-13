import { Navigate, useLocation } from "react-router-dom";

const STORAGE_KEY = "app_lang";
const DEFAULT_LOCALE = "fa";

export default function AutoLangRedirect() {
  const location = useLocation();
  const path = location.pathname;

  const langInPath = path.split("/")[1];

  if (langInPath === "fa" || langInPath === "en") return null;

  const storedLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LOCALE;

  return <Navigate to={`/${storedLang}${path}`} replace />;
}
