import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_BASE_URL + "/order";

const ordersApi = createApi({
  baseQuery: fetchBaseQuery({ baseUrl, credentials: "include" }),
  endpoints: (build) => ({
    createCheckout: build.mutation({
      query: () => ({
        url: "/checkout",
        method: "POST",
      }),
    }),
    getOrder: build.query({
      query: (id: string) => `/payment/${id}`,
    }),
  }),
});

export const { useCreateCheckoutMutation, useGetOrderQuery } = ordersApi;
export default ordersApi;
