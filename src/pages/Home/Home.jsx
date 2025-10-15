import { useEffect } from "react";
import Footer from "../../components/Footer/Footer";
import TitleHeader from "../../components/modules/TitleHeader/TileHeader";
import HelpUseage from "../../components/templates/Home/HelpUseage/HelpUseage";
import HeroBanner from "../../components/templates/Home/HeroBanner/HeroBanner";
import ReadyEnvironment from "../../components/templates/Home/ReadyEnvironment/ReadyEnvironment";
import VideoText from "../../components/templates/Home/VideoText/VideoText";
import { useTranslation } from "../../hook/useTranslation";
import useWindowWidth from "../../hook/useWindowWidth";
import Loading from "../../components/modules/Loading/Loading";
import Cover from "../../components/modules/Cover/Cover";
import { useHomedata } from "../../store/useHomedata";
export default function Home() {
  const { t, locale } = useTranslation();
  const width = useWindowWidth();
  const { loading } = useHomedata();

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
