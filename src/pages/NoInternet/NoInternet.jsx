import { motion } from "framer-motion";
import { Wifi } from "iconsax-react";
import { useTranslation } from "../../hook/useTranslation";

export default function NoInternet({ onRetry }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center h-[100dvh] bg-gradient-to-b from-blue-50 to-white text-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <Wifi size="80" color="#3b82f6" variant="Bold" className="mb-4" />
        <h1 className="text-xl font-bold text-gray-700 mb-2">
          {t("Internet connection is not established")} 🌐
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          {t("Please check your internet connection and try again")}
        </p>
        <button
          onClick={onRetry}
          className="bg-blue-500 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-600 transition"
        >
          {t("Try again")}
        </button>
      </motion.div>
    </div>
  );
}
