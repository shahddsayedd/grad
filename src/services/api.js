import axios from "axios";
import { create } from "zustand";

const API_BASE_URL = "https://fakestoreapi.com";

export const fetchProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data;
};

export const createUser = async (user) => {
  const response = await axios.post(`${API_BASE_URL}/users`, user);
  return response.data;
};

export const getProduct = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};

export const useProductStore = create((set) => ({
  products: [],
  loading: false,
  error: null,
  getProducts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetchProducts();
      set({ products: response, loading: false });
    } catch (err) {
      set({ error: "Failed to load products", loading: false });
    }
  }
}));
