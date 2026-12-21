import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_BASE_URL + "/user";

const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: baseUrl, credentials: "include" }),
  tagTypes: ["Wishlist", "Cart"],
  endpoints: (build) => ({
    getUser: build.query({
      query: () => "",
    }),
    getWishlist: build.query({
      query: () => "/wishlist",
      providesTags: ["Wishlist"],
    }),
    getCart: build.query({
      query: () => "/cart",
      providesTags: ["Cart"],
    }),
    getOrders: build.query({
      query: () => "/orders",
    }),
    updateInformations: build.mutation({
      query: (body) => ({
        url: "/",
        method: "PATCH",
        body,
      }),
    }),
    updatePassword: build.mutation({
      query: (body) => ({
        url: "/password",
        method: "PATCH",
        body,
      }),
    }),
  }),
});

export const {
  useGetUserQuery,
  useGetWishlistQuery,
  useGetCartQuery,
  useGetOrdersQuery,
  useUpdateInformationsMutation,
  useUpdatePasswordMutation,
} = userApi;
export default userApi;
