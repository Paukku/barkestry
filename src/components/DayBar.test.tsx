import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DayBar } from "./DayBar";

describe("DayBar", () => {
  it("should display the current day and ageing points", () => {
    render(<DayBar day={5} ageingPoints={10} onNextDay={vi.fn()} />);

    expect(screen.getByText("Day 5")).toBeInTheDocument();
    expect(screen.getByText("Ageing points: 10")).toBeInTheDocument();
  });

  it("should call onNextDay when the 'Next day' button is clicked", () => {
    const onNextDay = vi.fn();
    render(<DayBar day={1} ageingPoints={4} onNextDay={onNextDay} />);

    const button = screen.getByRole("button", { name: "Next day" });
    fireEvent.click(button);

    expect(onNextDay).toHaveBeenCalledTimes(1);
  });

  it("should have the 'day' class on its outermost element", () => {
    const { container } = render(<DayBar day={1} ageingPoints={4} onNextDay={vi.fn()} />);
    
    // The outermost element is the first child of the container in this test setup
    expect(container.firstChild).toHaveAttribute("class", "day");
  });
});