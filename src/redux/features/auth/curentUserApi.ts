import { baseApi } from "../../services/baseApi";
import type { AuthUser } from "./auth.types";

export const sessionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentUser: builder.query<AuthUser, void>({
      query: () => ({
        
        url: "/auth/me",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetCurrentUserQuery } = sessionApi;