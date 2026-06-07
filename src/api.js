import axios from "axios";

// Tạo instance Axios để gọi API backend
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export default api;