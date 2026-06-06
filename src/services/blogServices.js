// services/blogService.js

import axios from "axios";

const API_URL = "http://localhost:3001/api/blogs/allBlogs"; // change according to your backend

export const getBlogs = async () => {
  const response = await axios.get(`${API_URL}?limit=10`);
  return response.data;
};