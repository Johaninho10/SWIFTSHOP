import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_BASE_URL + "/payment";

const paymentApi = createApi({
  reducerPath: "paymentApi",
  baseQuery: fetchBaseQuery({ baseUrl, credentials: "include" }),
  endpoints: (build) => ({
    getPaymentStatus: build.query({
      query: (reference: string) => `/${reference}`,
    }),
  }),
});

export const { useGetPaymentStatusQuery } = paymentApi;
export default paymentApi;
