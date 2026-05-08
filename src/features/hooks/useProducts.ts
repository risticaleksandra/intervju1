import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import type { Product } from "../utils/productTypes";

export const useProducts = () => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const result = await getProducts();
        console.log(result);
        setData(result);
      } catch (err: any) {
        setError(err.message || "SOmething went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return { data, error, loading };
};
