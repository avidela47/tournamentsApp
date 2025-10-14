import { render, screen } from "@testing-library/react";
import App from "../App";
test("renderiza navbar", () => {
  render(<App />);
  expect(screen.getByRole("navigation")).toBeInTheDocument();
});
