import api from "../configs/axios";

export const getFactories = async () => {
  const { data } = await api.get("/object/factory/");
  return data;
};
