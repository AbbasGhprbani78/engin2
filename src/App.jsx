import { useRoutes } from "react-router-dom";
import routes from "./routes";
import { useTranslation } from "./hook/useTranslation";
import Header from "./components/Header/Header";
import Menu from "./components/Menu/Menu";
import { useEffect, useState } from "react";
import NoInternet from "./pages/NoInternet/NoInternet";
import AppErrorBoundary from "./pages/ErrorBoundary";
import useWindowWidth from "./hook/useWindowWidth";
import { useHomedata } from "./store/useHomedata";
import { getFactories } from "./services/getFactories";
import { BASE_API } from "./configs/baseUrl";

export default function App() {
  const router = useRoutes(routes);
  const { locale } = useTranslation();
  const dir = locale === "fa" ? "rtl" : "ltr";
  const [isOnline, setIsOnline] = useState(true);
  const width = useWindowWidth();
  const { setDataHome, setLoading } = useHomedata();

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
        throw error;
      } finally {
        const isMobile = width <= 640;
        if (isMobile) {
          setTimeout(() => setLoading(false), 2000);
        } else {
          setLoading(false);
        }
      }
    };

    fetchData();
  }, [locale]);

  useEffect(() => {
    const updateNetworkStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);
    updateNetworkStatus();

    return () => {
      window.removeEventListener("online", updateNetworkStatus);
      window.removeEventListener("offline", updateNetworkStatus);
    };
  }, []);

  if (!isOnline) {
    return <NoInternet onRetry={() => window.location.reload()} />;
  }
  return (
    <AppErrorBoundary>
      <div dir={dir} className="wrapper">
        {width > 640 && <Header />}
        {router}
        <Menu />
      </div>
    </AppErrorBoundary>
  );
}
