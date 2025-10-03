import { useRoutes } from "react-router-dom";
import routes from "./routes";
import { useTranslation } from "./hook/useTranslation";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Menu from "./components/Menu/Menu";

export default function App() {
  const router = useRoutes(routes);
  const { locale } = useTranslation();

  const dir = locale === "fa" ? "rtl" : "ltr";

  return (
    <div dir={dir} className="wrapper">
      <Header />
      {router}
      {/* <Menu /> */}
      {/* <Footer /> */}
    </div>
  );
}
{
  /* هدر بچسبه به انتها */
}
