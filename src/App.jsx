import { useRoutes } from "react-router-dom";
import routes from "./routes";
import { useTranslation } from "./hook/useTranslation";

export default function App() {
  const router = useRoutes(routes);
  const { locale } = useTranslation();

  const dir = locale === "fa" ? "rtl" : "ltr";

  return <div dir={dir}>{router}</div>;
}
