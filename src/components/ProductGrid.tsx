import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";

interface Props {
  title: string;
  type: string;
  category?: string;
  rating?: number;
  sort?: string;
  search?: string;
}

function ProductGrid({
  title,
  type,
  category = "",
  rating = 0,
  sort = "",
  search = "",
}: Props) {
  const {
    data: products,
    loading,
  } = useFetch<Product>(
    "http://localhost:3000/products"
  );

  if (loading) {
    return <Loader />;
  }

  let filtered = [...products];

  if (type === "trending") {
    filtered = filtered.filter(
      (p) => p.isTrending
    );
  }

  if (type === "featured") {
    filtered = filtered.filter(
      (p) => p.isFeatured
    );
  }

  // Category
  if (category !== "") {
    filtered = filtered.filter(
      (p) => p.category === category
    );
  }

  // Rating
  if (rating > 0) {
    filtered = filtered.filter(
      (p) => p.rating >= rating
    );
  }

  // Search
  console.log("Grid Search:", search);
  if (search.trim()) {
  const query =
    search
      .toLowerCase()
      .trim();

  filtered =
    filtered.filter(
      (p) =>
        p.name
          .toLowerCase()
          .includes(query) ||
        p.brand
          .toLowerCase()
          .includes(query) ||
        p.category
          .toLowerCase()
          .includes(query)
    );
}

  // Sorting
  if (sort === "low") {
    filtered.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sort === "high") {
    filtered.sort(
      (a, b) => b.price - a.price
    );
  }

  // Home page sections
  if (type !== "all") {
    filtered = filtered.slice(0, 8);
  }

  if (filtered.length === 0) {
    return (
      <div className="alert alert-warning">
        No products found.
      </div>
    );
  }

  return (
    <>
      <h2 className="mb-4">
        {title}
      </h2>

      <div className="row">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="col-xl-3 col-lg-4 col-md-6 mb-4"
          >
            <ProductCard
              product={product}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductGrid;