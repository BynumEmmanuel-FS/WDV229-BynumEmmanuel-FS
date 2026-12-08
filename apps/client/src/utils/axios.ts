import axios from "axios";

const server = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

export default server;
