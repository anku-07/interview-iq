import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || undefined,
  timeout: 15_000,
});

export default axiosInstance;
