import { combineSlices, configureStore } from "@reduxjs/toolkit";

// combineSlices works with no slices yet, and each feature can add its own slice later.
export const rootReducer = combineSlices();

// A function and not a single store, so each request on the server gets its own store
// and one user's data never ends up in another user's page.
export function makeStore() {
  return configureStore({ reducer: rootReducer });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
