import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "../components/Card";
import API from "../config.js";

const Store = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          `${API}/api/products`
        );
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="store w-[100%] flex  flex-col  h-screen justify-center items-center gap-30  bg-mauve-700 ">
    

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && (
        <div className="product-container   flex gap-4 flex-wrap w-[80%] ">
          {products.length > 0 ? (
            products.map((product) => (
              <Card key={product._id} product={product} />
            ))
          ) : (
            <p>No products available.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Store;