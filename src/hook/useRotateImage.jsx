import api from "../configs/axios";
import { useImageTokenPointsStore } from "../store/useImageTokenPointsStore";
import { useInfoProduct } from "../store/useInfoProduct";

export function useRotateImage() {
  const { infoProduct } = useInfoProduct();
  const { setImgPath, token } = useImageTokenPointsStore.getState();

  const rotateImage = async () => {
    if (!infoProduct) return;

    try {
      const payload = {
        option: {},
        rotate: true,
        scale: 5,
        featur_value: {
          size: infoProduct?.featur_value?.size?.[0] || "",
          arrangement: "1/3",
        },
        arrangement: "1/3",
        size: infoProduct?.featur_value?.size?.[0] || "",
        object_id: infoProduct.object_id,
        procode: infoProduct.procode,
        token,
      };

      const { data } = await api.post("/log/newdistinction/", payload);
      if (data?.data?.img) setImgPath(data.data.img);

      return data?.data;
    } catch (error) {
      console.error("Rotate error:", error);
      throw error;
    }
  };

  return { rotateImage };
}
