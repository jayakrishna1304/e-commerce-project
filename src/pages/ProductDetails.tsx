import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import type{ Product } from "../types/Product";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState<Product | null>(
      null
    );

  useEffect(() => {
    fetch(
      `http://localhost:3000/products/${id}`
    )
      .then((res) => res.json())
      .then((data) =>
        setProduct(data)
      );
  }, [id]);

  if (!product) {
    return (
      <div className="container py-5">
        Loading...
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">

        <div className="col-lg-5">
          <img
            src={product.image}
            className="img-fluid"
          />
        </div>

        <div className="col-lg-7">
          <h2>{product.name}</h2>

          <h4>
            ₹{product.price}
          </h4>

          <p>
            ⭐ {product.rating}
          </p>

          <p>
            {product.description}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;