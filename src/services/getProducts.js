import api from "../configs/axios";

export const getProducts = async () => {
  const { data } = await api.get("/object/objfac/");
  return data;
};
