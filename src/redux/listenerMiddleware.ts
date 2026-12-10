import {
  createListenerMiddleware,
  isAnyOf,
  type TypedStartListening,
} from "@reduxjs/toolkit";

import type { RootState, AppDispatch } from "./store";

import { loginApi } from "./features/auth/loginApi";
import { registerApi } from "./features/auth/registerApi";

import { setAccessToken } from "../utils/tokenStorage";

export const listenerMiddleware = createListenerMiddleware();

type AppStartListening = TypedStartListening<
  RootState,
  AppDispatch
>;

export const startAppListening =
  listenerMiddleware.startListening as AppStartListening;

startAppListening({
  matcher: isAnyOf(
    loginApi.endpoints.login.matchFulfilled,
    registerApi.endpoints.register.matchFulfilled
  ),

  effect: (action) => {
    console.log("Access token set in listenerMiddleware");
    console.log("Access token:", action);
    if (
      loginApi.endpoints.login.matchFulfilled(action) ||
      registerApi.endpoints.register.matchFulfilled(action)
    ) {
      setAccessToken(action.payload.accessToken);
    }
  },
});