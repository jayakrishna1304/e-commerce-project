import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useSearch } from "../context/SearchContext";

function Navbar() {
  const { state: cartState } =
    useCart();

  const {
    state: wishlistState,
  } = useWishlist();

  const {
    search,
    setSearch,
  } = useSearch();

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        <Link
          to="/"
          className="navbar-brand fw-bold fs-3 text-primary"
        >
          TechStore
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="nav"
        >

          <div className="d-flex mx-lg-4 flex-grow-1 my-3 my-lg-0">
            <input
              className="form-control"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />
          </div>

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link
                to="/"
                className="nav-link"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/products"
                className="nav-link"
              >
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/wishlist"
                className="nav-link"
              >
                ❤️
                <span className="badge bg-danger ms-1">
                  {
                    wishlistState
                      .wishlist.length
                  }
                </span>
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/cart"
                className="nav-link"
              >
                🛒
                <span className="badge bg-primary ms-1">
                  {
                    cartState.cart
                      .length
                  }
                </span>
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;