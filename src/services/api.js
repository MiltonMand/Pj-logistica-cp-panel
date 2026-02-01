import axios from "axios";
import { urlBase } from "./url.js";

const api = axios.create({
  baseURL: urlBase,
  withCredentials: true,
});

export default api;
