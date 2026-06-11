import axios from "axios";

const api = axios.create({
  baseURL:
    "https://travel-backend-kbnt.onrender.com"
});

export default api;