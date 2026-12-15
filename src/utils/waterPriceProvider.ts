import { defaultWaterCosts } from "../config/default-water-costs";

export type WaterPriceInfo = {
  waterPrice: number;
  wasteWaterPrice: number;
  baseFee: number;
  source: "BEWO Standardwert";
  stand: "Lokale Konfiguration";
};

export const waterPriceNotice =
  "Es werden BEWO-Orientierungswerte verwendet. Die tatsächlichen Preise können regional abweichen.";

export function getWaterPrice(): number {
  return defaultWaterCosts.waterPricePerCubicMeter;
}

export function getWasteWaterPrice(): number {
  return defaultWaterCosts.wasteWaterPricePerCubicMeter;
}

export function getBaseFee(): number {
  return defaultWaterCosts.baseFeePerYear;
}

export function getWaterPriceInfo(): WaterPriceInfo {
  return {
    waterPrice: getWaterPrice(),
    wasteWaterPrice: getWasteWaterPrice(),
    baseFee: getBaseFee(),
    source: defaultWaterCosts.source,
    stand: defaultWaterCosts.stand,
  };
}
