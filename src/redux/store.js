// store.js
import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./api/authApi";
import { firebaseUserApi } from "./api/firebaseUserApi";
import { firebaseOrdersApi } from "./api/firebaseOrdersApi";
import { firebaseStoriesApi } from "./api/firebaseStoriesApi";

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [firebaseUserApi.reducerPath]: firebaseUserApi.reducer,
    [firebaseOrdersApi.reducerPath]: firebaseOrdersApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(firebaseUserApi.middleware)
      .concat(firebaseOrdersApi.middleware)
      .concat(firebaseStoriesApi.middleware),
});
