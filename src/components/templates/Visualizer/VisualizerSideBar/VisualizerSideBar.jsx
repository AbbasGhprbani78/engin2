"use client";
import { useState } from "react";
import { Filter, SearchNormal1 } from "iconsax-react";
import { motion, AnimatePresence } from "framer-motion";
import ProductBox from "../../../modules/ProductBox/ProductBox";
import { useTranslation } from "../../../../hook/useTranslation";

export default function VisualizerSideBar() {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const { t, locale } = useTranslation();
  return (
    <div className=" px-5 pt-3 h-full flex flex-col gap-5">
      <div className="flex items-center justify-between gap-2">
        <motion.button
          onClick={() => setIsSearchActive(false)}
          animate={{ width: isSearchActive ? 48 : "100%" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`rounded-[var(--radius-10)] flex items-center justify-center gap-1 h-[38px] cursor-pointer  text-[var(--color-3)]
              transition-colors duration-200 
              ${
                !isSearchActive
                  ? "bg-black text-white"
                  : "bg-[var(--color-4)] hover:bg-black hover:text-white"
              }`}
        >
          <Filter size="20" color="currentColor" />
          <AnimatePresence>
            {!isSearchActive && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-[14px]"
              >
                {t("Filters")}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        <motion.div
          onClick={() => setIsSearchActive(true)}
          animate={{ width: isSearchActive ? "100%" : 48 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`rounded-[var(--radius-10)] h-[38px] flex items-center justify-center gap-2 px-2 overflow-hidden cursor-pointer text-[var(--color-3)]
              transition-colors duration-200 
              ${
                isSearchActive
                  ? "bg-black text-white"
                  : "bg-[var(--color-4)] hover:bg-black hover:text-white"
              }`}
        >
          <AnimatePresence>
            {isSearchActive && (
              <motion.input
                key="searchInput"
                type="text"
                maxLength={40}
                autoComplete="off"
                placeholder={`${t("Search")}...`}
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "100%" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-transparent outline-none text-[15px] placeholder-gray-300 text-white"
              />
            )}
          </AnimatePresence>
          <SearchNormal1 size="20" color="currentColor" />
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center gap-1 ">
        <ButtonTab
          onClick=""
          text={t("Wall")}
          src={"/public/images/wall.png"}
        />
        <ButtonTab
          onClick=""
          text={t("Floor")}
          src={"/public/images/floor.png"}
        />
        <ButtonTab
          onClick=""
          text={t("Carpet")}
          src={"/public/images/carpet.png"}
        />
      </div>
      <div
        className="grid grid-cols-2 gap-2 overflow-y-auto hide-scrollbar"
        style={{ maxHeight: "calc(100vh - 190px)" }}
      >
        {Array(10)
          .fill(0)
          .map((_, index) => (
            <ProductBox key={index} />
          ))}
      </div>
    </div>
  );
}

function ButtonTab({ onClick = () => {}, text = "", src = "" }) {
  return (
    <button
      onClick={onClick}
      className="group px-3 h-[30px] pb-1 border border-[#d9d9d9] rounded-[var(--radius-20)]  flex-1 
             text-[var(--color-3)] text-[15px] flex items-center justify-center gap-2
             bg-transparent hover:bg-black hover:text-white transition-colors duration-300"
    >
      {text}
      <span
        className="w-5 h-4 bg-[var(--color-3)] group-hover:bg-white transition-colors duration-300"
        style={{
          WebkitMask: `url(${src}) no-repeat center`,
          WebkitMaskSize: "contain",
          mask: `url(${src}) no-repeat center`,
          maskSize: "contain",
        }}
      />
    </button>
  );
}
