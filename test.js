<div className="flex flex-col w-full  md:h-[calc(100%_-_90px)] bg-emerald-300">
  <div className="overflow-y-auto hide-scrollbar h-[calc(100%_-_160px)] bg-amber-400 ">
    {Object.entries(filtersItems).map(([key, values], index) => (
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

        <div className=" ">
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
                  <span className="text-sm text-black">{v}</span>
                  <span className="custom-checkbox ">
                    <input
                      type="checkbox"
                      id={`${key}-${v}`}
                      name={key}
                      value={v}
                      checked={selectedFilters[key]?.includes(v) || false}
                      onChange={(e) =>
                        handleFilterChange(key, v, e.target.checked)
                      }
                    />
                    <span className="checkmark"></span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </div>
  <div className="flex items-center gap-1  bg-sky-500">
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
</div>;
