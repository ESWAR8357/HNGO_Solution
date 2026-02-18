import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/query"
});

export const askMongo = async (question, limit = 10) => {
  const res = await API.post("/", { question, limit });
  return res.data;
};
