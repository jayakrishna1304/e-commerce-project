import type{ Product } from "../types/Product";

interface CartItem extends Product {
  quantity: number;
}

export interface CartState {
  cart: CartItem[];
}

type Action =
  | {
      type: "ADD";
      payload: Product;
    }
  | {
      type: "REMOVE";
      payload: number;
    }
  | {
      type: "INCREMENT";
      payload: number;
    }
  | {
      type: "DECREMENT";
      payload: number;
    }
  | {
      type: "CLEAR";
    };

export const initialState: CartState = {
  cart: [],
};

export function cartReducer(
  state: CartState,
  action: Action
): CartState {
  switch (action.type) {
    case "ADD": {
      const existing =
        state.cart.find(
          (item) =>
            item.id ===
            action.payload.id
        );

      if (existing) {
        return {
          cart:
            state.cart.map(
              (item) =>
                item.id ===
                action.payload.id
                  ? {
                      ...item,
                      quantity:
                        item.quantity +
                        1,
                    }
                  : item
            ),
        };
      }

      return {
        cart: [
          ...state.cart,
          {
            ...action.payload,
            quantity: 1,
          },
        ],
      };
    }

    case "REMOVE":
      return {
        cart:
          state.cart.filter(
            (item) =>
              item.id !==
              action.payload
          ),
      };

    case "INCREMENT":
      return {
        cart:
          state.cart.map(
            (item) =>
              item.id ===
              action.payload
                ? {
                    ...item,
                    quantity:
                      item.quantity +
                      1,
                  }
                : item
          ),
      };

    case "DECREMENT":
      return {
        cart:
          state.cart.map(
            (item) =>
              item.id ===
              action.payload
                ? {
                    ...item,
                    quantity:
                      Math.max(
                        1,
                        item.quantity -
                          1
                      ),
                  }
                : item
          ),
      };

    case "CLEAR":
      return {
        cart: [],
      };

    default:
      return state;
  }
}