export type Periodicity = "annual" | "monthly" | "weekly" | "daily";

export type MaintenanceCost = {
  id: number;
  description: string;
  value: number;
  periodicity: Periodicity;
};

export type RideProfitInput = {
  fuelPrice: string;
  fuelEfficiency: string;
  insuranceValue: string;
  insurancePeriodicity: Periodicity;
  insurancePremium: string;
  maintenanceCosts: MaintenanceCost[];
  vehicleValue: string;
  workingHours: string;
  workingDays: string;
  rideValue: string;
  rideDistance: string;
  rideTime: string;
};

export type RideProfitResult = {
  shortTermProfit: number | null;
  longTermProfit: number | null;
};

export function parseNumericInput(value: string): number {
  const formattedValue = value
    .replace(/[^0-9.,]/g, "")
    .replace(",", ".")
    .replace(/(\\..*)\\./g, "$1");

  return formattedValue === "" || Number.isNaN(Number.parseFloat(formattedValue))
    ? 0
    : Number.parseFloat(formattedValue);
}

export function calculateRideProfit(input: RideProfitInput): RideProfitResult | null {
  const {
    fuelPrice,
    fuelEfficiency,
    insuranceValue,
    insurancePeriodicity,
    insurancePremium,
    maintenanceCosts,
    vehicleValue,
    workingHours,
    workingDays,
    rideValue,
    rideDistance,
    rideTime,
  } = input;

  if (!fuelPrice || !fuelEfficiency || !rideValue || !rideDistance || !rideTime) {
    return null;
  }

  const fuelCostPerKm =
    parseNumericInput(fuelEfficiency) > 0
      ? parseNumericInput(fuelPrice) / parseNumericInput(fuelEfficiency)
      : 0;
  const rideFuelCost = fuelCostPerKm * parseNumericInput(rideDistance);
  const shortTerm = parseNumericInput(rideValue) - rideFuelCost;

  const daysPerWeek = parseNumericInput(workingDays) || 5;
  const hoursPerDay = parseNumericInput(workingHours) || 8;
  const annualWorkedMinutes = (hoursPerDay * 60 * daysPerWeek * 252) / 5;

  const annualCosts = maintenanceCosts.map((cost) => {
    switch (cost.periodicity) {
      case "monthly":
        return cost.value * 12;
      case "weekly":
        return cost.value * (252 / daysPerWeek);
      case "daily":
        return cost.value * ((252 * daysPerWeek) / 5 * hoursPerDay / 8);
      default:
        return cost.value;
    }
  });

  const annualInsurance = (() => {
    switch (insurancePeriodicity) {
      case "monthly":
        return parseNumericInput(insuranceValue) * 12;
      case "weekly":
        return parseNumericInput(insuranceValue) * (252 / daysPerWeek);
      case "daily":
        return parseNumericInput(insuranceValue) * ((252 * daysPerWeek) / 5 * hoursPerDay / 8);
      default:
        return parseNumericInput(insuranceValue);
    }
  })();

  const annualPremium = parseNumericInput(insurancePremium);
  const timeFactor =
    annualWorkedMinutes > 0 ? parseNumericInput(rideTime) / annualWorkedMinutes : 0;

  const rideMaintenanceCost = annualCosts.reduce((total, cost) => total + cost, 0) * timeFactor;
  const rideInsuranceCost = annualInsurance * timeFactor;
  const rideDepreciation = parseNumericInput(vehicleValue) * 0.0333 * timeFactor;
  const rideRiskCost = annualPremium * 0.1 * timeFactor;

  const longTerm =
    parseNumericInput(rideValue) -
    rideFuelCost -
    rideMaintenanceCost -
    rideInsuranceCost -
    rideDepreciation -
    rideRiskCost;

  return {
    shortTermProfit: Number.isNaN(shortTerm) ? null : shortTerm,
    longTermProfit: Number.isNaN(longTerm) ? null : longTerm,
  };
}
