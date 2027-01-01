import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { BreedingForm } from "./BreedingForm";
import { Dog } from "../domain/dog";

const mockDogs: Dog[] = [
  {
    id: 1,
    name: "Luna",
    breed: "Husky",
    sex: "female",
    energy: 100,
    hunger: 0,
    age: 3,
    motherId: null,
    fatherId: null
  },
  {
    id: 2,
    name: "Apollo",
    breed: "Husky",
    sex: "male",
    energy: 100,
    hunger: 0,
    age: 3,
    motherId: null,
    fatherId: null
  },
  {
    id: 3,
    name: "Nova",
    breed: "White Shepherd",
    sex: "female",
    energy: 100,
    hunger: 0,
    age: 3,
    motherId: null,
    fatherId: null
  },
  {
    id: 4,
    name: "Rocky",
    breed: "Husky",
    sex: "male",
    energy: 100,
    hunger: 0,
    age: 3,
    motherId: null,
    fatherId: null
  }
];

describe("BreedingForm", () => {
  it("should filter dogs by sex and select the first available dog of each sex by default", () => {
    render(<BreedingForm dogs={mockDogs} onBreed={vi.fn()} />);

    const motherSelect = screen.getByLabelText("Mother");
    const fatherSelect = screen.getByLabelText("Father");

    // Check if only females are in Mother select
    const motherOptions = motherSelect.querySelectorAll("option");
    expect(motherOptions).toHaveLength(2);
    expect(motherOptions[0].textContent).toBe("Luna");
    expect(motherOptions[1].textContent).toBe("Nova");

    // Check if only males are in Father select
    const fatherOptions = fatherSelect.querySelectorAll("option");
    expect(fatherOptions).toHaveLength(2);
    expect(fatherOptions[0].textContent).toBe("Apollo");
    expect(fatherOptions[1].textContent).toBe("Rocky");

    // Check default selections
    expect(motherSelect).toHaveDisplayValue("Luna");
    expect(fatherSelect).toHaveDisplayValue("Apollo");
  });

  it("should disable the button and show error message when dogs cannot breed", () => {
    // Nova (White Shepherd) and Apollo (Husky) cannot breed
    render(<BreedingForm dogs={mockDogs} onBreed={vi.fn()} />);

    const motherSelect = screen.getByLabelText("Mother");
    const fatherSelect = screen.getByLabelText("Father");

    fireEvent.change(motherSelect, { target: { value: "3" } });
    fireEvent.change(fatherSelect, { target: { value: "2" } });

    const breedButton = screen.getByRole("button", { name: "Breed" });
    expect(breedButton).toBeDisabled();
    expect(screen.getByText("These dogs cannot breed")).toBeInTheDocument();
  });

  it("should enable the button and hide error message when dogs can breed", () => {
    // Luna (Husky) and Apollo (Husky) can breed
    render(<BreedingForm dogs={mockDogs} onBreed={vi.fn()} />);

    const motherSelect = screen.getByLabelText("Mother");
    const fatherSelect = screen.getByLabelText("Father");

    fireEvent.change(motherSelect, { target: { value: "1" } });
    fireEvent.change(fatherSelect, { target: { value: "2" } });

    const breedButton = screen.getByRole("button", { name: "Breed" });
    expect(breedButton).toBeEnabled();
    expect(screen.queryByText("These dogs cannot breed")).not.toBeInTheDocument();
  });

  it("should call onBreed with the correct dog objects when button is clicked", () => {
    const onBreedMock = vi.fn();
    render(<BreedingForm dogs={mockDogs} onBreed={onBreedMock} />);

    const motherSelect = screen.getByLabelText("Mother");
    const fatherSelect = screen.getByLabelText("Father");

    fireEvent.change(motherSelect, { target: { value: "1" } });
    fireEvent.change(fatherSelect, { target: { value: "2" } });

    fireEvent.click(screen.getByRole("button", { name: "Breed" }));

    expect(onBreedMock).toHaveBeenCalledWith(
      mockDogs.find(d => d.id === 1)!,
      mockDogs.find(d => d.id === 2)!
    );
  });

  it("should have the class name 'breeding' on the outermost element", () => {
    const { container } = render(<BreedingForm dogs={mockDogs} onBreed={vi.fn()} />);
    expect(container.firstChild).toHaveAttribute("class", "breeding");
  });
});
