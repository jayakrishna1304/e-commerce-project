import {
  createContext,
  useContext,
  useReducer,
  useEffect,
} from "react";

import {
  cartReducer,
  initialState,
} from "../reducer/cartReducer";

const CartContext =
  createContext<any>(null);

export function CartProvider({
  children,
}: any) {
  const [state, dispatch] =
    useReducer(
      cartReducer,
      initialState,
      () => {
        const data =
          localStorage.getItem(
            "cart"
          );

        return data
          ? JSON.parse(data)
          : initialState;
      }
    );

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(state)
    );
  }, [state]);

  return (
    <CartContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(
    CartContext
  );
}