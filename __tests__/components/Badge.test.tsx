import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Easy</Badge>);
    expect(screen.getByText("Easy")).toBeInTheDocument();
  });

  it("applies difficulty variant styles for easy", () => {
    render(<Badge variant="easy">Easy</Badge>);
    const badge = screen.getByText("Easy");
    expect(badge).toHaveClass("bg-emerald-100");
  });

  it("applies difficulty variant styles for medium", () => {
    render(<Badge variant="medium">Medium</Badge>);
    const badge = screen.getByText("Medium");
    expect(badge).toHaveClass("bg-amber-100");
  });

  it("applies difficulty variant styles for hard", () => {
    render(<Badge variant="hard">Hard</Badge>);
    const badge = screen.getByText("Hard");
    expect(badge).toHaveClass("bg-rose-100");
  });
});
