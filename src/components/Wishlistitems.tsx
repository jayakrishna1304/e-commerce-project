import { useWishlist } from "../context/WishlistContext";
import { toast } from "react-toastify";

function WishlistItems() {
    const {
        state,
        dispatch,
    } = useWishlist();

    if (
        state.wishlist.length ===
        0
    ) {
        return (
            <div className="alert alert-info">
                Wishlist Empty
            </div>
        );
    }

    return (
        <>
            <h2 className="mb-4">
                My Wishlist
            </h2>

            <div className="row">

                {state.wishlist.map(
                    (item: any) => (
                        <div
                            className="col-lg-3 mb-4"
                            key={item.id}
                        >
                            <div className="card h-100">

                                <img
                                    src={item.image}
                                    className="card-img-top"
                                    height="250"
                                />

                                <div className="card-body">

                                    <h6>
                                        {item.name}
                                    </h6>

                                    <h5>
                                        ₹
                                        {item.price}
                                    </h5>

                                    <button
                                        className="btn btn-danger w-100"
                                        onClick={() => {
                                            dispatch({
                                                type:
                                                    "REMOVE_WISHLIST",
                                                payload: item.id,
                                            });

                                            toast.info(
                                                "Removed From Wishlist"
                                            );
                                        }}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        </div>
                    )
                )}

            </div>
        </>
    );
}

export default WishlistItems;