import axios from "axios";

export const baseURL = axios.create({
  baseURL: "http://localhost:3000/book/",
});

export const userBaseURL = axios.create({
  baseURL: "http://localhost:3000/user/",
});

baseURL.interceptors.request.use(
  (config) => {
    const authtoken = localStorage.getItem("userAuth");
    const token = JSON.parse(authtoken)?.token;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;

      return config;
    }
  },
  (error) => {
    console.log("auth-rq-err", error);
  },
);
