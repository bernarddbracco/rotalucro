import { describe, expect, it } from "vitest";
import { calculateRideProfit, parseNumericInput, type RideProfitInput } from "./calculations";

const baseInput: RideProfitInput = {
  fuelPrice: "6",
  fuelEfficiency: "12",
  insuranceValue: "0",
  insurancePeriodicity: "annual",
  insurancePremium: "0",
  maintenanceCosts: [],
  vehicleValue: "0",
  workingHours: "8",
  workingDays: "5",
  rideValue: "30",
  rideDistance: "24",
  rideTime: "30",
};

describe("parseNumericInput", () => {
  it("parses decimal values with comma or dot", () => {
    expect(parseNumericInput("12,50")).toBe(12.5);
    expect(parseNumericInput("12.50")).toBe(12.5);
  });

  it("returns zero for empty or invalid input", () => {
    expect(parseNumericInput("")).toBe(0);
    expect(parseNumericInput("abc")).toBe(0);
  });
});

describe("calculateRideProfit", () => {
  it("calculates short- and long-term profit when there are no annual costs", () => {
    expect(calculateRideProfit(baseInput)).toEqual({
      shortTermProfit: 18,
      longTermProfit: 18,
    });
  });

  it("deducts annualized maintenance and insurance costs from long-term profit", () => {
    const result = calculateRideProfit({
      ...baseInput,
      maintenanceCosts: [{ id: 1, description: "Oil", value: 100, periodicity: "monthly" }],
      insuranceValue: "50",
      insurancePeriodicity: "monthly",
    });

    expect(result).not.toBeNull();
    expect(result!.shortTermProfit).toBe(18);
    expect(result!.longTermProfit).toBeLessThan(result!.shortTermProfit!);
  });

  it("does not calculate until all required ride and fuel inputs are present", () => {
    expect(calculateRideProfit({ ...baseInput, rideTime: "" })).toBeNull();
  });
});
