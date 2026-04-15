import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com"
});

/* Get all products */
export const getProducts = () => API.get("/products");

/* Get single product by ID */
export const getProductById = (id) => API.get(`/products/${id}`);

/* Get products by category */
export const getProductsByCategory = (category) =>
  API.get(`/products/category/${category}`);

/* Get all available categories */
export const getCategories = () => API.get("/products/categories");