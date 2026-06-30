import { Link } from "react-router-dom";
import type{ Product } from "../types/Product";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { toast } from "react-toastify";

interface Props {
  product: Product;
}

function ProductCard({ product }: Props) {
  const { dispatch: cartDispatch } =
    useCart();

  const {
    dispatch: wishlistDispatch,
  } = useWishlist();

  return (
    <div className="card h-100 shadow-sm border-0 product-card">

      <div className="position-relative">

        <img
          src={product.image}
          className="card-img-top"
          height="250"
        />

        <span className="badge bg-danger position-absolute top-0 end-0 m-2">
          {product.discount}% OFF
        </span>

      </div>

      <div className="card-body d-flex flex-column">

        <h6>{product.name}</h6>

        <small>
          ⭐ {product.rating}
        </small>

        <div className="mt-2">
          <span className="fw-bold fs-5">
            ₹{product.price}
          </span>

          <span className="text-decoration-line-through text-muted ms-2">
            ₹{product.oldPrice}
          </span>
        </div>

        <div className="mt-auto">

          <Link
            to={`/product/${product.id}`}
            className="btn btn-primary w-100 mb-2"
          >
            View Details
          </Link>

          <div className="d-flex gap-2">

           <button
  className="btn btn-warning flex-fill"
  onClick={() => {
    cartDispatch({
      type: "ADD",
      payload: product,
    });

    toast.success(
      "Added To Cart"
    );
  }}
>
  Cart
</button>
            <button
  className="btn btn-outline-danger"
  onClick={() => {
    wishlistDispatch({
      type:
        "ADD_WISHLIST",
      payload: product,
    });

    toast.success(
      "Added To Wishlist"
    );
  }}
>
  ❤️
</button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;