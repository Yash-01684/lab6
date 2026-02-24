import React, { useEffect, useRef, useState } from "react";
import { fetchProducts } from "../services/productService";
import ProductList from "./ProductList";
import SkeletonCard from "./SkeletonCard";

function ProductContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);
  const latestRequestId = useRef(0);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      const requestId = ++latestRequestId.current;

      abortControllerRef.current = new AbortController();

      try {
        const data = await fetchProducts(abortControllerRef.current.signal);

        // Prevent stale update
        if (requestId === latestRequestId.current) {
          setProducts(data);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Failed to fetch products");
        }
      } finally {
        if (requestId === latestRequestId.current) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  if (loading) {
    return (
      <div className="grid">
        {[...Array(8)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) return <p className="error">{error}</p>;

  return <ProductList products={products} />;
}

export default ProductContainer;