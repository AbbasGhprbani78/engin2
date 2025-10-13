import { useRoutes } from "react-router-dom";
import routes from "./routes";
import { useTranslation } from "./hook/useTranslation";
import Header from "./components/Header/Header";
import Menu from "./components/Menu/Menu";
import { useEffect } from "react";
import { getFactories } from "./services/getFactories";
import { useHomedata } from "./store/useHomedata";
import { BASE_API } from "./configs/baseUrl";
import Loading from "./components/modules/Loading/Loading";
import { useLoadingStore } from "./store/useLoadingStore";

export default function App() {
  const router = useRoutes(routes);
  const { locale } = useTranslation();
  const dir = locale === "fa" ? "rtl" : "ltr";
  const { setDataHome } = useHomedata();
  const { loading, setLoading } = useLoadingStore();
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getFactories();
        const data = response.data;
        setDataHome(data);
        if (data[0]?.name) {
          document.title = data[0]?.name;
        }

        if (data[0]?.logo) {
          const favicon =
            document.querySelector("link[rel='icon']") ||
            document.createElement("link");
          favicon.rel = "icon";
          favicon.href = `${BASE_API}${data[0]?.logo}`;
          document.head.appendChild(favicon);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [locale, setDataHome]);

  return (
    <div dir={dir} className="wrapper">
      <Header />
      {router}
      <Menu />
      {loading && <Loading />}
    </div>
  );
}
