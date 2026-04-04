import axios from "axios";

export const BaseURL = axios.create({
  BaseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  //   baseURL: "http://localhost:3000/book/",
  // });

  // export const userBaseURL = axios.create({
  //   baseURL: "http://localhost:3000/user/",
});

BaseURL.interceptors.request.use(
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
