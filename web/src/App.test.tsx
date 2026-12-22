import { render, screen, fireEvent } from "@testing-library/react";
import NavBar from "./components/NavBar";

describe("NavBar", () => {
  it("renders the main navigation with its links", () => {
    render(<NavBar />);

    expect(
      screen.getByRole("navigation", { name: /main navigation/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute(
      "href",
      "/Dashboard",
    );
  });

  it("starts expanded, showing the link labels", () => {
    render(<NavBar />);

    expect(screen.getByText("Home")).not.toHaveClass("hidden");
  });

  it("hides the labels when the toggle button is clicked", () => {
    render(<NavBar />);

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByText("Home")).toHaveClass("hidden");
  });

  it("shows the labels again on a second click", () => {
    render(<NavBar />);
    const button = screen.getByRole("button");

    fireEvent.click(button);
    fireEvent.click(button);

    expect(screen.getByText("Home")).not.toHaveClass("hidden");
  });
});
