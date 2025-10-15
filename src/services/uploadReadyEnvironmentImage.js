import api from "../configs/axios.js";
import { useImageTokenPointsStore } from "../store/useImageTokenPointsStore.jsx";

export const uploadReadyEnvironmentImage = async (key, value) => {
  const { setImgPath, setPoints, reset, setToken } =
    useImageTokenPointsStore.getState();
  reset();

  try {
    const formData = new FormData();
    formData.append(key, value);
    const response = await api.post("/log/upload/", formData);

    if (response.status === 200 || response.status === 201) {
      const img = response.data?.data?.img;
      let points = response.data?.points;
      const token = response.data?.data?.token;
      const object_id = response.data?.data?.object_id;

      if (points && Array.isArray(points)) {
        points = points.map((point) => {
          if (point.id === 0) {
            return {
              ...point,
              material: { object_id },
            };
          }
          return point;
        });
      }

      if (points) setPoints(points);
      if (token) setToken(token);

      if (img) {
        await new Promise((resolve, reject) => {
          const image = new Image();
          image.src = img;
          image.onload = () => {
            setImgPath(img);
            resolve(true);
          };
          image.onerror = (err) => reject(err);
        });
      }
    }
  } catch (error) {
    console.error("Upload failed:", error);
    throw error;
  }
};
