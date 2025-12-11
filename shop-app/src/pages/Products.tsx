import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/api";
import type { Product } from "../types/product";
import ProductCard from "../components/ProductCard";

function Products() {
  const [sortOption, setSortOption] = useState<
    "default" | "title" | "price-asc" | "price-desc"
  >("default");

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortOption) {
      case "title":
        return a.title.localeCompare(b.title);
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  if (isLoading || isFetching) {
    return (
      <div className="flex flex-col items-center justify-center min-h-40">
        <div className="w-10 h-10 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-2 text-sm">Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-40">
        <p className="text-red-600 text-sm font-bold">Error</p>
        <p>{error?.message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between items-center mb-10 gap-20 max-w-3xl mx-auto mt-10">
      <div className="flex flex-row items-center gap-10">
        <h1 className="text-2xl font-bold">Products</h1>

        <div className="flex items-center gap-2">
          <label htmlFor="sort">Sort:</label>
          <select
            id="sort"
            value={sortOption}
            onChange={(e) =>
              setSortOption(
                e.target.value as
                  | "default"
                  | "title"
                  | "price-asc"
                  | "price-desc"
              )
            }
            className="border px-2 py-1 rounded"
          >
            <option value="default">Default</option>
            <option value="title">Title</option>
            <option value="price-asc">Price: lowest first</option>
            <option value="price-desc">Price: highest first</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {sortedProducts.map((p: Product) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;
