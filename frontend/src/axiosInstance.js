import axios from "axios";

export const baseURL = axios.create({
  baseURL: "http://localhost:3000/book/",
});

export const userBaseURL = axios.create({
  baseURL: "http://localhost:3000/user/",
});
