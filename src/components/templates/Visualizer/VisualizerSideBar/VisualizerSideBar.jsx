import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowUp2, Filter, SearchNormal1 } from "iconsax-react";
import { motion, AnimatePresence } from "framer-motion";
import ProductBox from "../../../modules/ProductBox/ProductBox";
import { useTranslation } from "../../../../hook/useTranslation";
import { getProducts } from "../../../../services/getProducts";
import { lvl1_menu, lvl2_menu, lvl3_menu } from "../../../../utils/checkType";
import { useImageTokenPointsStore } from "../../../../store/useImageTokenPointsStore";
import api from "../../../../configs/axios";
import Button from "../../../modules/Button/Button";
import Loading from "../../../modules/Loading/Loading";
import { useInfoProduct } from "../../../../store/useInfoProduct";
export default function VisualizerSideBar({ setOpenMenu, openMenu }) {
  const { t, locale } = useTranslation();
  const [isSearchActive, setIsSearchActive] = useState(null);
  const [dataProducts, setDataProducts] = useState([]);
  const [level, setLevel] = useState(0);
  const [object, setObject] = useState({ m: [], o: [] });
  const [history, setHistory] = useState([]);
  const [filtersItems, setFilterItems] = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({});
  const [searchValue, setSearchValue] = useState("");
  const tabs = [t("Products"), t("Favorite")];
  const [activeTab, setActiveTab] = useState(0);
  const [underlineProps, setUnderlineProps] = useState({ width: 0, left: 0 });
  const setShowMenuMobileTop = useInfoProduct(
    (state) => state.setShowMenuMobileTop
  );
  const showMenuMobileTop = useInfoProduct((state) => state.showMenuMobileTop);
  const {
    points,
    setPoints,
    token,
    setImgPath,
    activeProductId,
    setActiveProductId,
  } = useImageTokenPointsStore();
  const [loading, setLoading] = useState(false);
  const [LoadingProducts, setLoadingProducts] = useState(false);
  const tabRefs = useRef([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoadingProducts(true);
      try {
        const data = await getProducts();
        if (data && data[2] && data[2][locale]) {
          setFilterItems(data[2][locale]);
        }
        setDataProducts(data);
        if (Array.isArray(data?.[2])) {
          const { m, o } = lvl1_menu(data);
          setObject({ m, o });
          setLevel(1);
          setHistory([{ m, o, level: 1 }]);
        } else if (Array.isArray(data?.[1])) {
          setObject({ m: [], o: data[1] });
          setLevel(0);
          setHistory([{ m: [], o: data[1], level: 0 }]);
        } else {
          setObject({ m: [], o: [] });
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchData();
  }, [locale]);

  const handleClickItem = (item, currentLevel) => {
    const level_2 = lvl2_menu(dataProducts) || { m: [], o: [] };
    const level_3 = lvl3_menu(dataProducts) || { m: [], o: [] };

    let m = [];
    let o = [];

    if (currentLevel === 1) {
      m = (level_2.m || []).filter((i) => i.model_parent === item.object_id);
      o = (level_2.o || []).filter((i) => i.model_parent === item.object_id);
    } else if (currentLevel === 2) {
      m = (level_3.m || []).filter((i) => i.model_parent === item.object_id);
      o = (level_3.o || []).filter((i) => i.model_parent === item.object_id);
    }

    if (m.length || o.length) {
      setObject({ m, o });
      setLevel(currentLevel + 1);
      setHistory([...history, { m, o, level: currentLevel + 1 }]);
    }
  };

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      const last = newHistory[newHistory.length - 1];
      setObject({ m: last.m, o: last.o });
      setLevel(last.level);
      setHistory(newHistory);
    }
  };

  const ChangeTexture = async (data) => {
    try {
      setLoading(true);
      const response = await api.post("/log/newdistinction/", data);
      if (response.status === 200 && response.data.data?.img) {
        const img = new Image();
        img.src = response.data.data.img;
        img.onload = () => {
          setImgPath(response.data.data.img);
          setLoading(false);
        };
        img.onerror = () => {
          console.error("Failed to load image");
          setLoading(false);
        };
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
      throw error;
    }
  };

  const filteredProducts = (object.o || []).map((product) => {
    let features;
    if (locale === "fa") {
      features = product.translate;
    } else {
      features = {};
      Object.keys(filtersItems).forEach((key) => {
        features[key] = product.featur_value?.[key] || [];
      });
    }
    return { ...product, features };
  });

  const handleFilterChange = (key, value, checked) => {
    setSelectedFilters((prev) => {
      const prevValues = prev[key] || [];
      if (checked) {
        return { ...prev, [key]: [...prevValues, value] };
      } else {
        return { ...prev, [key]: prevValues.filter((v) => v !== value) };
      }
    });
  };

  const filteredAndAppliedProducts = useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    return filteredProducts.filter((product) => {
      const matchesFilters = Object.entries(selectedFilters).every(
        ([key, values]) => {
          if (!values.length) return true;
          const productValues =
            product.features[key] || product.features[key] === 0
              ? product.features[key]
              : [];
          return values.some((v) => productValues.includes(v));
        }
      );

      const matchesSearch =
        !query || product.name?.toLowerCase().includes(query);

      return matchesFilters && matchesSearch;
    });
  }, [filteredProducts, selectedFilters, searchValue]);

  useEffect(() => {
    const currentTab = tabRefs.current[activeTab];
    if (currentTab) {
      setUnderlineProps({
        width: currentTab.offsetWidth,
        left: currentTab.offsetLeft,
      });
    }
  }, [activeTab]);

  return (
    <>
      <div className=" pt-1 lg:pt-3 h-full flex flex-col gap-5 w-[95%] mx-auto rounded-t-[var(--radius-20)] lg:rounded-0 lg:mx-0 lg:w-full bg-white ">
        <div
          className=" flex justify-center wrap_arrow"
          onClick={() => {
            setOpenMenu(!openMenu);
            if (showMenuMobileTop) {
              setShowMenuMobileTop(false);
            }
          }}
        >
          <ArrowUp2
            size={20}
            color="#000"
            className={`${openMenu ? "rotate-180" : "rotate-0"} font-bold`}
          />
        </div>
        <div className="w-full ">
          <div className="relative flex justify-between border-b border-gray-300 lg:border-none">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                ref={(el) => (tabRefs.current[index] = el)}
                onClick={() => setActiveTab(index)}
                className={`relative flex-1 text-center py-3 text-sm font-medium transition-colors duration-300 lg:hidden ${
                  activeTab === index ? "text-black font-bold" : "text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}

            <motion.div
              className="absolute bottom-0 h-[3px] lg:h-0 bg-black lg:bg-none rounded-full"
              layout
              initial={false}
              animate={{
                width: underlineProps.width,
                left: underlineProps.left,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </div>
          <div className="mt-2 text-center text-black px-5 h-full">
            {activeTab === 0 && (
              <>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <motion.button
                    onClick={() => {
                      setShowFilters((prev) => !prev);
                      setIsSearchActive(false);
                    }}
                    animate={{ width: isSearchActive === true ? 48 : "100%" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`rounded-[var(--radius-10)] flex items-center justify-center gap-1 h-[38px] cursor-pointer text-[var(--color-3)]
            transition-colors duration-200 
            ${
              showFilters === true
                ? "bg-black text-white"
                : "bg-[var(--color-4)] hover:bg-black hover:text-white"
            }`}
                  >
                    <Filter size="20" color="currentColor" />
                    <AnimatePresence>
                      {(isSearchActive === false ||
                        isSearchActive === null) && (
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
                    onClick={() => {
                      setIsSearchActive(true);
                      setShowFilters(false);
                    }}
                    animate={{ width: isSearchActive === true ? "100%" : 48 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={`rounded-[var(--radius-10)] h-[38px] flex items-center justify-center gap-2 px-2 overflow-hidden cursor-pointer text-[var(--color-3)]
            transition-colors duration-200 
            ${
              isSearchActive === true
                ? "bg-black text-white"
                : "bg-[var(--color-4)] hover:bg-black hover:text-white"
            }`}
                  >
                    <AnimatePresence>
                      {isSearchActive === true && (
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
                          value={searchValue}
                          onChange={(e) => setSearchValue(e.target.value)}
                        />
                      )}
                    </AnimatePresence>
                    <SearchNormal1 size="20" color="currentColor" />
                  </motion.div>
                </div>
                {showFilters ? (
                  <div className="flex flex-col w-full h-[75dvh] lg:h-[calc(100vh_-_150px)]">
                    <div className=" overflow-y-auto hide-scrollbar  h-[calc(100%_-_250px)] lg:h-full">
                      {Object.entries(filtersItems).map(
                        ([key, values], index) => (
                          <div
                            key={key}
                            className={`pb-4 ${
                              index !== Object.entries(filtersItems).length - 1
                                ? "border-b border-gray-200"
                                : ""
                            }`}
                          >
                            <h3 className="text-sm font-bold text-gray-800 my-3 text-start">
                              {key}
                            </h3>

                            <ul className="space-y-2">
                              {values.map((v) => (
                                <li
                                  key={v}
                                  className="
                flex justify-between items-center gap-2 cursor-pointer
                rounded-lg px-2 py-1
                transition-colors duration-200
                hover:bg-gray-100 hover:text-black
              "
                                >
                                  <label
                                    htmlFor={`${key}-${v}`}
                                    className="flex justify-between mt-2 gap-2 w-full cursor-pointer"
                                  >
                                    <span className="text-sm text-black">
                                      {v}
                                    </span>
                                    <span className="custom-checkbox ">
                                      <input
                                        type="checkbox"
                                        id={`${key}-${v}`}
                                        name={key}
                                        value={v}
                                        checked={
                                          selectedFilters[key]?.includes(v) ||
                                          false
                                        }
                                        onChange={(e) =>
                                          handleFilterChange(
                                            key,
                                            v,
                                            e.target.checked
                                          )
                                        }
                                      />
                                      <span className="checkmark"></span>
                                    </span>
                                  </label>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-3 shrink-0 bg-white py-2 sticky bottom-0">
                      <Button
                        text={t("Save")}
                        width="100%"
                        onClick={() => setShowFilters(false)}
                      />
                      <Button
                        text={t("Delete Filter")}
                        width="100%"
                        backgroundColor="#fff"
                        color="#000"
                        border={"1px solid #000"}
                        onClick={() => setSelectedFilters({})}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    {history.length > 1 && (
                      <button
                        onClick={handleBack}
                        className="text-sm bg-black text-white text-left w-full flex items-center justify-center gap-1 rounded-[var(--radius-10)] px-2 py-2"
                      >
                        {t("Back")}
                        <ArrowLeft
                          size="20"
                          color="#fff"
                          className={locale === "fa" ? "" : "rotate-180"}
                        />
                      </button>
                    )}
                    {LoadingProducts ? (
                      <div className="flex justify-center items-center h-[calc(100vh_-_380px)]  lg:h-[calc(100vh_-_190px)] w-full">
                        <div className="w-8 h-8 border-2 border-gray-800 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : (
                      <>
                        {filteredAndAppliedProducts.length === 0 && (
                          <div className="h-[calc(100vh_-_380px)]  lg:h-[calc(100vh_-_190px)] flex items-center justify-between w-full">
                            <p className="text-gray-400 text-sm col-span-2 text-center mt-10">
                              {t("No products found")}
                            </p>
                          </div>
                        )}
                        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-2 gap-2 overflow-y-auto hide-scrollbar h-[calc(100vh_-_400px)]  lg:h-[calc(100vh_-_190px)]">
                          {(object.m || []).map((item) => (
                            <ProductBox
                              key={item.object_id}
                              item={item}
                              showInfo={false}
                              onClick={() => handleClickItem(item, level)}
                            />
                          ))}
                          {filteredAndAppliedProducts.map((product) => (
                            <ProductBox
                              key={product.object_id}
                              item={product}
                              isActive={activeProductId === product.object_id}
                              showInfo={true}
                              onClick={() => {
                                let checkedPoints = points.filter(
                                  (point) => point.checked
                                );
                                if (checkedPoints.length > 0) {
                                  setOpenMenu(false);
                                  setActiveProductId(product.object_id);
                                  let newPoints = points.map((point) =>
                                    point.checked
                                      ? { ...point, material: product }
                                      : point
                                  );
                                  setPoints(newPoints);

                                  const oldPoints = points.reduce(
                                    (acc, point) => {
                                      if (!point.checked && point.material)
                                        acc[point.id] =
                                          point.material.object_id;
                                      return acc;
                                    },
                                    {}
                                  );

                                  let newpostData = {
                                    oldPoint: oldPoints,
                                    point: {
                                      points: newPoints
                                        .filter((point) => point.checked)
                                        .map((point) => point.id),
                                      object_id: product.object_id,
                                    },
                                    featur_value: product.features,
                                    procode: product.procode,
                                    token,
                                  };

                                  ChangeTexture(newpostData);
                                }
                              }}
                            />
                          ))}
                          {object.m.length === 0 && object.o.length === 0 && (
                            <p className="text-gray-400 text-sm col-span-2 text-center mt-10">
                              {t("No products found")}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </>
                )}
              </>
            )}
            {activeTab === 1 && (
              <div>{t("You have not added any products yet")}</div>
            )}
          </div>
        </div>
      </div>
      {loading && <Loading />}
    </>
  );
}

//  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-2 gap-2 overflow-y-auto hide-scrollbar h-[calc(100vh_-_380px)]  lg:h-[calc(100vh_-_190px)]">
//                         {(object.m || []).map((item) => (
//                           <ProductBox
//                             key={item.object_id}
//                             item={item}
//                             showInfo={false}
//                             onClick={() => handleClickItem(item, level)}
//                           />
//                         ))}

//                         {filteredAndAppliedProducts.map((product) => (
//                           <ProductBox
//                             key={product.object_id}
//                             item={product}
//                             isActive={activeProductId === product.object_id}
//                             showInfo={true}
//                             onClick={() => {
//                               let checkedPoints = points.filter(
//                                 (point) => point.checked
//                               );
//                               if (checkedPoints.length > 0) {
//                                 setOpenMenu(false);
//                                 setActiveProductId(product.object_id);
//                                 let newPoints = points.map((point) =>
//                                   point.checked
//                                     ? { ...point, material: product }
//                                     : point
//                                 );
//                                 setPoints(newPoints);

//                                 const oldPoints = points.reduce(
//                                   (acc, point) => {
//                                     if (!point.checked && point.material)
//                                       acc[point.id] = point.material.object_id;
//                                     return acc;
//                                   },
//                                   {}
//                                 );

//                                 let newpostData = {
//                                   oldPoint: oldPoints,
//                                   point: {
//                                     points: newPoints
//                                       .filter((point) => point.checked)
//                                       .map((point) => point.id),
//                                     object_id: product.object_id,
//                                   },
//                                   featur_value: product.features,
//                                   procode: product.procode,
//                                   token,
//                                 };

//                                 ChangeTexture(newpostData);
//                               }
//                             }}
//                           />
//                         ))}

//                         {object.m.length === 0 && object.o.length === 0 && (
//                           <p className="text-gray-400 text-sm col-span-2 text-center mt-10">
//                             {t("No products found")}
//                           </p>
//                         )}
//                       </div>
