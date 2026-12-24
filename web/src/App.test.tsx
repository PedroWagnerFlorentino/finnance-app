import { render, screen, fireEvent, within } from "@testing-library/react";
import NavBar from "./components/NavBar";

function getMainNav() {
  return screen.getByRole("navigation", { name: /main navigation/i });
}

describe("NavBar", () => {
  it("renders the main navigation with its links", () => {
    render(<NavBar />);
    const mainNav = getMainNav();

    expect(mainNav).toBeInTheDocument();
    expect(
      within(mainNav).getByRole("link", { name: /home/i }),
    ).toHaveAttribute("href", "/");
    expect(
      within(mainNav).getByRole("link", { name: /dashboard/i }),
    ).toHaveAttribute("href", "/Dashboard");
  });

  it("starts expanded, showing the link labels", () => {
    render(<NavBar />);

    expect(within(getMainNav()).getByText("Home")).not.toHaveClass("md:hidden");
  });

  it("hides the labels on desktop when the collapse button is clicked", () => {
    render(<NavBar />);

    fireEvent.click(screen.getByRole("button", { name: /recolher menu/i }));

    expect(within(getMainNav()).getByText("Home")).toHaveClass("md:hidden");
  });

  it("shows the labels again on a second click", () => {
    render(<NavBar />);

    fireEvent.click(screen.getByRole("button", { name: /recolher menu/i }));
    fireEvent.click(screen.getByRole("button", { name: /expandir menu/i }));

    expect(within(getMainNav()).getByText("Home")).not.toHaveClass("md:hidden");
  });
});
