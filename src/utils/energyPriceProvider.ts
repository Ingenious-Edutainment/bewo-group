import {
  getDefaultPrice,
  getEnergyUnit as getConfiguredEnergyUnit,
  type ConsumptionType,
  type EnergyType,
  type EnergyUnit,
} from "./energyPriceHelpers";

export type { ConsumptionType, EnergyType, EnergyUnit };

export type EnergyPriceInfo = {
  price: number;
  unit: EnergyUnit;
  source: "BEWO Standardwert";
  stand: "Lokale Konfiguration";
};

export const energyPriceNotice =
  "Es werden BEWO-Orientierungswerte verwendet. Die tatsächlichen Preise können regional abweichen.";

export const GAS_CALORIFIC_VALUE_KWH_PER_M3 = 10.5;
export const GAS_CONDITIONING_FACTOR = 0.95;
export const HEATING_OIL_KWH_PER_LITER = 10;

export function getEnergyPrice(energyType: EnergyType): number {
  return getDefaultPrice(energyType);
}

export function getEnergyPriceInfo(energyType: EnergyType): EnergyPriceInfo {
  return {
    price: getEnergyPrice(energyType),
    unit: getEnergyUnit(energyType),
    source: "BEWO Standardwert",
    stand: "Lokale Konfiguration",
  };
}

export function getEnergyUnit(energyType: ConsumptionType): EnergyUnit {
  return getConfiguredEnergyUnit(energyType);
}
