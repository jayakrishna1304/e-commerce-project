import type{ Product } from "../types/Product";

export interface WishlistState {
  wishlist: Product[];
}

type Action =
  | {
      type: "ADD_WISHLIST";
      payload: Product;
    }
  | {
      type:
        "REMOVE_WISHLIST";
      payload: number;
    };

export const initialWishlist = {
  wishlist: [],
};

export function wishlistReducer(
  state: WishlistState,
  action: Action
): WishlistState {
  switch (action.type) {
    case "ADD_WISHLIST": {
      const exists =
        state.wishlist.find(
          (item) =>
            item.id ===
            action.payload.id
        );

      if (exists)
        return state;

      return {
        wishlist: [
          ...state.wishlist,
          action.payload,
        ],
      };
    }

    case "REMOVE_WISHLIST":
      return {
        wishlist:
          state.wishlist.filter(
            (item) =>
              item.id !==
              action.payload
          ),
      };

    default:
      return state;
  }
}