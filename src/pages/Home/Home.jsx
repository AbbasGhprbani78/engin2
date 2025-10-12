import Footer from "../../components/Footer/Footer";
import TitleHeader from "../../components/modules/TitleHeader/TileHeader";
import HelpUseage from "../../components/templates/Home/HelpUseage/HelpUseage";
import HeroBanner from "../../components/templates/Home/HeroBanner/HeroBanner";
import ReadyEnvironment from "../../components/templates/Home/ReadyEnvironment/ReadyEnvironment";
import VideoText from "../../components/templates/Home/VideoText/VideoText";
import { useTranslation } from "../../hook/useTranslation";

export default function Home() {
  const { t, locale } = useTranslation();

  return (
    <main className={`${locale === "fa" ? "font-fa" : "font-en"}`}>
      <HeroBanner />
      <div className="px-5 md:px-8 lg:px-12 xl:px-17">
        <TitleHeader text={t("Ready environments")} />
        <ReadyEnvironment />
        <VideoText />
        <TitleHeader text={t("User guide")} />
        <HelpUseage />
      </div>
      <Footer />
    </main>
  );
}
