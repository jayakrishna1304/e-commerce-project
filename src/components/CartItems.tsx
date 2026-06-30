import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

function CartItems() {
    const {
        state,
        dispatch,
    } = useCart();

    const total =
        state.cart.reduce(
            (
                sum: number,
                item: any
            ) =>
                sum +
                item.price *
                item.quantity,
            0
        );

    if (
        state.cart.length === 0
    ) {
        return (
            <div className="alert alert-info">
                Cart is Empty
            </div>
        );
    }

    return (
        <>
            <h2 className="mb-4">
                Shopping Cart
            </h2>

            <div className="row">

                <div className="col-lg-8">

                    {state.cart.map(
                        (item: any) => (
                            <div
                                className="card mb-3"
                                key={item.id}
                            >
                                <div className="row g-0">

                                    <div className="col-md-3">
                                        <img
                                            src={item.image}
                                            className="img-fluid"
                                        />
                                    </div>

                                    <div className="col-md-9 p-3">

                                        <h5>
                                            {item.name}
                                        </h5>

                                        <h4>
                                            ₹
                                            {item.price}
                                        </h4>

                                        <div className="d-flex gap-2">

                                            <button
                                                className="btn btn-secondary"
                                                onClick={() => {
                                                    dispatch({
                                                        type: "REMOVE",
                                                        payload: item.id,
                                                    });

                                                    toast.info(
                                                        "Removed From Cart"
                                                    );
                                                }}
                                            >
                                                -
                                            </button>

                                            <span className="mt-2">
                                                {
                                                    item.quantity
                                                }
                                            </span>

                                            <button
                                                className="btn btn-secondary"
                                                onClick={() =>
                                                    dispatch(
                                                        {
                                                            type:
                                                                "INCREMENT",
                                                            payload:
                                                                item.id,
                                                        }
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            className="btn btn-danger mt-3"
                                            onClick={() =>
                                                dispatch(
                                                    {
                                                        type:
                                                            "REMOVE",
                                                        payload:
                                                            item.id,
                                                    }
                                                )
                                            }
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>
                            </div>
                        )
                    )}

                </div>

                <div className="col-lg-4">

                    <div className="card p-4">

                        <h4>
                            Price Details
                        </h4>

                        <hr />

                        <h5>
                            Total:
                            ₹{total}
                        </h5>

                        <button className="btn btn-warning mt-3">
                            Checkout
                        </button>

                    </div>

                </div>

            </div>
        </>
    );
}

export default CartItems;