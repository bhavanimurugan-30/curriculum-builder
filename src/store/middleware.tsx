import type { Middleware } from "@reduxjs/toolkit";

const loggerMiddleware: Middleware =
  (store) => (next) => (action) => {
    console.log("Dispatched Action:", action);

    const result = next(action);

    console.log("Updated State:", store.getState());

    return result;
  };

export default loggerMiddleware;