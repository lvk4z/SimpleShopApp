import ProductCard from "../components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { fetchRandom } from "../services/api";
import type { Product } from "../types/product";

function Home() {
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery<Product>({
    queryKey: ["product"],
    queryFn: fetchRandom,
    staleTime: 0,
    refetchOnMount: true,
  });

  if (isLoading) {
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
        <p className="mt-2 text-sm">Error</p>
        <p>{error?.message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between items-center mb-10 gap-20 max-w-3xl mx-auto mt-10">
      <div className="flex flex-row items-center gap-30">
        <h1>Random Product</h1>
      </div>
      {product && <ProductCard product={product} />}
    </div>
  );
}

export default Home;
