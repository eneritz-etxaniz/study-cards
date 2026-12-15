import { render, screen } from "@testing-library/react";
import { StoreProvider } from "./StoreProvider";
import { useAppDispatch } from "./useAppDispatch";

function StoreReader() {
  const dispatch = useAppDispatch();

  return <p>{typeof dispatch === "function" ? "store ready" : "no store"}</p>;
}

describe("StoreProvider", () => {
  it("gives the store to the components inside it", () => {
    render(
      <StoreProvider>
        <StoreReader />
      </StoreProvider>,
    );

    expect(screen.getByText("store ready")).toBeInTheDocument();
  });
});
