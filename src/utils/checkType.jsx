export const checkType = (state) => {
  const info = Array.isArray(state) ? state[0] : undefined;
  if (!Array.isArray(info)) return false;
  return info.every((item) => item && item.type_obj === "m");
};

const splitByTypeModel = (arr = []) => {
  const lvl = Array.isArray(arr) ? arr : [];
  const m = lvl.filter((item) => item && item.type_model === "m");
  const o = lvl.filter((item) => item && item.type_model === "o");
  return { m, o };
};

export const lvl1_menu = (state = []) => splitByTypeModel(state?.[1] || []);
export const lvl2_menu = (state = []) => splitByTypeModel(state?.[2] || []);
export const lvl3_menu = (state = []) => splitByTypeModel(state?.[3] || []);
