import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import userApi from "./user";

const baseUrl = import.meta.env.VITE_BASE_URL + "/cart";

const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({ baseUrl, credentials: "include" }),
  endpoints: (build) => ({
    addToCart: build.mutation({
      query: (body) => ({
        url: "/add-to-cart",
        method: "POST",
        body,
      }),
    }),
    updateCart: build.mutation({
      query: (body) => ({
        url: "/update-cart",
        method: "PATCH",
        body,
      }),
    }),
    clearCart: build.mutation({
      query: () => ({
        url: "/clear",
        method: "DELETE",
      }),
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        await queryFulfilled;
        dispatch(userApi.util.invalidateTags(["Cart"]));
      },
    }),
  }),
});

export const {
  useAddToCartMutation,
  useUpdateCartMutation,
  useClearCartMutation,
} = cartApi;
export default cartApi;
