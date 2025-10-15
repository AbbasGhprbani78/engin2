import { useRoutes } from "react-router-dom";
import routes from "./routes";
import { useTranslation } from "./hook/useTranslation";
import Header from "./components/Header/Header";
import Menu from "./components/Menu/Menu";
import { useEffect, useState } from "react";
import NoInternet from "./pages/NoInternet/NoInternet";
import AppErrorBoundary from "./pages/ErrorBoundary";
import useWindowWidth from "./hook/useWindowWidth";

export default function App() {
  const router = useRoutes(routes);
  const { locale } = useTranslation();
  const dir = locale === "fa" ? "rtl" : "ltr";
  const [isOnline, setIsOnline] = useState(true);
  const width = useWindowWidth();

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
