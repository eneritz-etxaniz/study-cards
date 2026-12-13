import { render, screen } from "@testing-library/react";
import messages from "@/messages/es.json";
import HomePage from "./page";

describe("HomePage", () => {
  it("shows the app name and a short description", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(messages.home.title);
    expect(screen.getByText(messages.home.subtitle)).toBeInTheDocument();
  });
});
