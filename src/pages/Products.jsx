import React, { useCallback, useContext, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import RenderTracker from "../components/RenderTracker";

function Products() {
  const { addToCart } = useContext(CartContext);

  const [filter, setFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  const products = useMemo(
    () => [
      { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
      { id: 2, name: "Headphones", price: 3000, category: "Electronics" },
      { id: 3, name: "Shoes", price: 2500, category: "Fashion" },
      { id: 4, name: "Watch", price: 4500, category: "Fashion" },
      { id: 5, name: "Backpack", price: 2000, category: "Accessories" },
      { id: 6, name: "Sunglasses", price: 1500, category: "Accessories" },
    ],
    []
  );

  // Filter + Sort with useMemo for optimization
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;
    if (filter !== "All") {
      filtered = products.filter((p) => p.category === filter);
    }

    return [...filtered].sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );
  }, [products, filter, sortOrder]);

  const handleAddToCart = useCallback(
    (product) => {
      addToCart(product);
    },
    [addToCart]
  );

  return (
    <div className="page">
      <h1>Products</h1>

      {/* === FILTER & SORT CONTROLS === */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ marginRight: "10px" }}>
          Filter by Category:
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={{ marginLeft: "10px", padding: "5px" }}
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
          </select>
        </label>

        <label>
          Sort by Price:
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ marginLeft: "10px", padding: "5px" }}
          >
            <option value="asc">Low → High</option>
            <option value="desc">High → Low</option>
          </select>
        </label>
      </div>

      {/* === PRODUCT GRID === */}
      <div className="product-grid">
        {filteredAndSortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <RenderTracker />
    </div>
  );
}

export default Products;
