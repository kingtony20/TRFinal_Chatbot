import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api", // backend base con la ruta /api
  timeout: 5000,
});
