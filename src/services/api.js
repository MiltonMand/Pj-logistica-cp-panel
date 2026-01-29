import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9000/api/company",
  withCredentials: true,
});

export default api;
