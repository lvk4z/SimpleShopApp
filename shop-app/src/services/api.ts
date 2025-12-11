import type { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com";

const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_URL}/products`);

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
};

const fetchRandom = async (): Promise<Product> => {
  const products = await fetchProducts();
  const index = Math.floor(Math.random() * products.length);
  return products[index];
};

export { fetchProducts, fetchRandom };
