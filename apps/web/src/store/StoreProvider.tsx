"use client";

import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

type StoreProviderProps = {
  children: ReactNode;
};

export function StoreProvider({ children }: StoreProviderProps) {
  // useState creates the store once and keeps it between renders.
  const [store] = useState(makeStore);

  return <Provider store={store}>{children}</Provider>;
}
