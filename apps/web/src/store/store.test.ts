import { createSlice } from "@reduxjs/toolkit";
import { makeStore, rootReducer } from "./store";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
  },
  selectors: {
    selectValue: (state) => state.value,
  },
});

describe("makeStore", () => {
  it("creates a new store every time", () => {
    expect(makeStore()).not.toBe(makeStore());
  });

  it("works with a slice added later", () => {
    const injectedCounter = counterSlice.injectInto(rootReducer);
    const store = makeStore();

    store.dispatch(counterSlice.actions.increment());

    expect(injectedCounter.selectors.selectValue(store.getState())).toBe(1);
  });
});
