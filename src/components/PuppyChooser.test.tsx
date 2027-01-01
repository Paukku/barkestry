import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PuppyChooser } from "./PuppyChooser";
import { makeTestDog } from "../domain/makeTestDog";

const mother = makeTestDog({
  name: "Luna",
  newbornPuppies: [
    { ...makeTestDog({ name: "Puppy 1", sex: "female" }), id: 10 },
    { ...makeTestDog({ name: "Puppy 2", sex: "male" }), id: 11 },
  ],
});

describe("PuppyChooser", () => {
  it("renders with the correct heading", () => {
    render(<PuppyChooser mother={mother} onChoose={vi.fn()} />);
    expect(screen.getByRole("heading", { name: "Puppies of Luna" })).toBeInTheDocument();
  });

  it("renders radio buttons for each puppy", () => {
    render(<PuppyChooser mother={mother} onChoose={vi.fn()} />);
    expect(screen.getByLabelText("Puppy 1, female")).toBeInTheDocument();
    expect(screen.getByLabelText("Puppy 2, male")).toBeInTheDocument();
  });

  it("selects the first puppy by default", () => {
    render(<PuppyChooser mother={mother} onChoose={vi.fn()} />);
    const firstPuppyRadio = screen.getByLabelText("Puppy 1, female");
    expect(firstPuppyRadio).toBeChecked();
  });

  it("provides a name input and a keep button", () => {
    render(<PuppyChooser mother={mother} onChoose={vi.fn()} />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Keep this puppy" })).toBeInTheDocument();
  });

  it("calls onChoose with the correct index and name", () => {
    const onChoose = vi.fn();
    render(<PuppyChooser mother={mother} onChoose={onChoose} />);

    const nameInput = screen.getByLabelText("Name");
    fireEvent.change(nameInput, { target: { value: "New Name" } });

    // Select the second puppy
    const secondPuppyRadio = screen.getByLabelText("Puppy 2, male");
    fireEvent.click(secondPuppyRadio);

    fireEvent.click(screen.getByRole("button", { name: "Keep this puppy" }));

    expect(onChoose).toHaveBeenCalledWith(1, "New Name");
  });

  it("displays error message when onChoose throws", () => {
    const onChoose = vi.fn().mockImplementation(() => {
      throw new Error("Invalid name");
    });
    render(<PuppyChooser mother={mother} onChoose={onChoose} />);

    fireEvent.click(screen.getByRole("button", { name: "Keep this puppy" }));

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Invalid name");
  });

  it("keeps the choices of two litters apart", () => {
    render(
      <>
        <PuppyChooser mother={mother} onChoose={vi.fn()} />
        <PuppyChooser mother={{ ...mother, name: "Nova" }} onChoose={vi.fn()} />
      </>
    );

    fireEvent.click(screen.getAllByLabelText("Puppy 2, male")[1]);

    const firstPuppies = screen.getAllByLabelText("Puppy 1, female");
    expect(firstPuppies[0]).toBeChecked();
    expect(firstPuppies[1]).not.toBeChecked();
  });
});
