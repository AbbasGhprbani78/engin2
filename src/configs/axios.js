import axios from "axios";
import { BASE_API } from "./baseUrl";

const api = axios.create({
  baseURL: BASE_API,
  headers: {
    "Content-Type": "application/json",
    authorization: "Bearer bWFyamFuOk1hcmphbkAxMjM0NTY=",
  },
});

export default api;

// ka324324adfaf32rr324324afaaq3rq4
//bWFyamFuOk1hcmphbkAxMjM0NTY=
