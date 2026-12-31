import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RotaLucroCalculator from "./page";

function inputInsideLabel(label: string): HTMLInputElement {
  const labelElement = screen.getByText(label, { exact: true });
  const input = labelElement.parentElement?.querySelector("input");

  if (!(input instanceof HTMLInputElement)) {
    throw new Error(`Input not found for label: ${label}`);
  }

  return input;
}

describe("RotaLucroCalculator", () => {
  it("renders the calculator and allows switching to Portuguese", () => {
    render(<RotaLucroCalculator />);

    expect(
      screen.getByRole("heading", { name: /Ride Profits Calculator/i }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "pt" },
    });

    expect(
      screen.getByRole("heading", { name: /Calculadora de Lucros de Corridas/i }),
    ).toBeInTheDocument();
  });

  it("calculates a ride from the form and displays both profit values", async () => {
    render(<RotaLucroCalculator />);

    fireEvent.click(
      screen.getByRole("button", { name: "Register Vehicle Data" }),
    );

    fireEvent.change(inputInsideLabel("Fuel Price per Liter:"), {
      target: { value: "6" },
    });
    fireEvent.change(inputInsideLabel("Distance per Liter (km/L or mi/L):"), {
      target: { value: "12" },
    });
    fireEvent.change(inputInsideLabel("Paid Value:"), {
      target: { value: "30" },
    });
    fireEvent.change(
      inputInsideLabel("Actual Distance (km or mi) Ridden Going/Returning:"),
      { target: { value: "24" } },
    );
    fireEvent.change(
      inputInsideLabel("Ride Total Time Since The End of The Last One (in minutes):"),
      { target: { value: "30" } },
    );

    await waitFor(() => {
      expect(screen.getAllByText("$18.00")).toHaveLength(2);
    });
  });
});
