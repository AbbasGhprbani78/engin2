import { useEffect, useState } from "react";
import Footer from "../../components/Footer/Footer";
import TitleHeader from "../../components/modules/TitleHeader/TileHeader";
import HelpUseage from "../../components/templates/Home/HelpUseage/HelpUseage";
import HeroBanner from "../../components/templates/Home/HeroBanner/HeroBanner";
import ReadyEnvironment from "../../components/templates/Home/ReadyEnvironment/ReadyEnvironment";
import VideoText from "../../components/templates/Home/VideoText/VideoText";
import { useTranslation } from "../../hook/useTranslation";
import { useHomedata } from "../../store/useHomedata";
import { getFactories } from "../../services/getFactories";
import { BASE_API } from "../../configs/baseUrl";
import useWindowWidth from "../../hook/useWindowWidth";
import Loading from "../../components/modules/Loading/Loading";
import Cover from "../../components/modules/Cover/Cover";
export default function Home() {
  const { setDataHome } = useHomedata();
  const [loading, setLoading] = useState(false);
  const { t, locale } = useTranslation();
  const width = useWindowWidth();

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
  }, [locale, setDataHome]);

  useEffect(() => {
    if (loading) document.body.classList.add("loading-active");
    else document.body.classList.remove("loading-active");
  }, [loading]);

  return (
    <main className={`${locale === "fa" ? "font-fa" : "font-en"}`}>
      <HeroBanner />
      <div className="px-5 md:px-8 lg:px-12 xl:px-17">
        <TitleHeader text={t("Ready environments")} />
        <ReadyEnvironment />
        <VideoText />
        <TitleHeader text={t("User guide")} isshow={true} />
        <HelpUseage />
      </div>
      <Footer />
      {loading && (width < 640 ? <Cover /> : <Loading />)}
    </main>
  );
}
