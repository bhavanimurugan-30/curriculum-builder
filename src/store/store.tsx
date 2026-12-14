import { configureStore } from "@reduxjs/toolkit";
import courseReducer from "./courseslice";
import loggerMiddleware from "./middleware.tsx";

export const store = configureStore({
  reducer: {
    course: courseReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;