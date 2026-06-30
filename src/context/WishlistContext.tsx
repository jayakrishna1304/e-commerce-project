import {
  createContext,
  useContext,
  useReducer,
  useEffect,
} from "react";

import {
  wishlistReducer,
  initialWishlist,
} from "../reducer/wishlistReducer";

const WishlistContext =
  createContext<any>(null);

export function WishlistProvider({
  children,
}: any) {
  const [state, dispatch] =
    useReducer(
      wishlistReducer,
      initialWishlist,
      () => {
        const data =
          localStorage.getItem(
            "wishlist"
          );

        return data
          ? JSON.parse(data)
          : initialWishlist;
      }
    );

  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(state)
    );
  }, [state]);

  return (
    <WishlistContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(
    WishlistContext
  );
}