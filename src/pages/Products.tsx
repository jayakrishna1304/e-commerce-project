import { useState } from "react";

import ProductGrid from "../components/ProductGrid";
import FilterSidebar from "../components/FilterSidebar";

import { useSearch } from "../context/SearchContext";

function Products() {
  const { search } =
    useSearch();

  const [category, setCategory] =
    useState("");

  const [rating, setRating] =
    useState(0);

  const [sort, setSort] =
    useState("");

  return (
    <div className="container py-5">
      <div className="row">

        <div className="col-lg-3">
          <FilterSidebar
            category={category}
            setCategory={
              setCategory
            }
            rating={rating}
            setRating={
              setRating
            }
            sort={sort}
            setSort={setSort}
          />
        </div>

        <div className="col-lg-9">

          <ProductGrid
            title="All Products"
            type="all"
            category={category}
            rating={rating}
            sort={sort}
            search={search}
          />

        </div>

      </div>
    </div>
  );
}

export default Products;