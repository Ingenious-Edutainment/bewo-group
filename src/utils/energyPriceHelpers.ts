import { defaultEnergyCosts } from "../config/default-energy-costs";

export type EnergyType =
  | "electricity"
  | "gas"
  | "heatingOil"
  | "districtHeating"
  | "heatPump";

export type ConsumptionType = EnergyType | "water";
export type EnergyUnit = "kWh" | "Liter" | "m³";

const defaultPrices: Record<EnergyType, number> = {
  electricity: defaultEnergyCosts.electricityPerKwh,
  gas: defaultEnergyCosts.gasPerKwh,
  heatingOil: defaultEnergyCosts.heatingOilPerLiter,
  districtHeating: defaultEnergyCosts.districtHeatingPerKwh,
  heatPump: defaultEnergyCosts.heatPumpPerKwh,
};

const energyUnits: Record<ConsumptionType, EnergyUnit> = {
  electricity: "kWh",
  gas: "kWh",
  heatingOil: "Liter",
  districtHeating: "kWh",
  heatPump: "kWh",
  water: "m³",
};

export function getDefaultPrice(energyType: EnergyType): number {
  return defaultPrices[energyType];
}

export function getEnergyUnit(energyType: ConsumptionType): EnergyUnit {
  return energyUnits[energyType];
}
