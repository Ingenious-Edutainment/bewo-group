export type HouseholdCostTransfer = {
  rentMonthly: number | null;
  electricityCostMonthly: number | null;
  heatingCostMonthly: number | null;
  waterCostMonthly: number | null;
  additionalHousingCostMonthly: number | null;
  extraLabel: string | null;
  extraCostMonthly: number | null;
};

export type HouseholdCostFields = {
  rent: string;
  electricity: string;
  heating: string;
  water: string;
  additionalCosts: string;
  customLabel: string;
  customCost: string;
};

export type HouseholdHeatingEnergyType =
  | "gas"
  | "heatingOil"
  | "districtHeating"
  | "heatPump";

export type HouseholdHeatingTransfer = {
  area: number | null;
  annualConsumption: number | null;
  energyType: HouseholdHeatingEnergyType;
};

export type HouseholdHeatingFields = {
  area: string;
  consumption: string;
  energyType: HouseholdHeatingEnergyType;
  period: string;
};

export type HouseholdElectricityTransfer = {
  annualConsumptionKwh: number | null;
};

export type HouseholdElectricityFields = {
  consumption: string;
};

export type HouseholdWaterTransfer = {
  annualConsumptionM3: number | null;
};

export type HouseholdWaterFields = {
  consumption: string;
};

export type HouseholdConsumptionKind =
  | "electricity"
  | "heatPump"
  | "gas"
  | "heatingOil"
  | "water";

export type HouseholdConsumptionTransfer = {
  area: number | null;
  annualConsumption: number | null;
  kind: HouseholdConsumptionKind;
  unit: "kWh" | "Liter" | "m³";
};

export type HouseholdConsumptionFields = {
  area: string;
  consumption: string;
  kind: HouseholdConsumptionKind;
  unit: "kWh" | "Liter" | "m³";
  period: string;
};

const storageKey = "bewo-household-cost-transfer";
const heatingStorageKey = "bewo-household-heating-transfer";
const electricityStorageKey = "bewo-household-electricity-transfer";
const waterStorageKey = "bewo-household-water-transfer";
const consumptionStorageKey = "bewo-household-consumption-transfer";

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

export function saveHouseholdCostTransfer(
  transfer: HouseholdCostTransfer,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(transfer));
  } catch {
    // The calculator remains usable if session storage is unavailable.
  }
}

export function readHouseholdCostTransfer(): HouseholdCostTransfer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) {
      return null;
    }

    const value = JSON.parse(raw) as Partial<HouseholdCostTransfer>;
    const nullableNumberFields = [
      value.rentMonthly,
      value.electricityCostMonthly,
      value.heatingCostMonthly,
      value.waterCostMonthly,
      value.additionalHousingCostMonthly,
      value.extraCostMonthly,
    ];

    if (
      nullableNumberFields.some(
        (field) => field !== null && field !== undefined && !isFiniteNumber(field),
      )
    ) {
      return null;
    }

    return {
      rentMonthly: isFiniteNumber(value.rentMonthly) ? value.rentMonthly : null,
      electricityCostMonthly: isFiniteNumber(value.electricityCostMonthly)
        ? value.electricityCostMonthly
        : null,
      heatingCostMonthly: isFiniteNumber(value.heatingCostMonthly)
        ? value.heatingCostMonthly
        : null,
      waterCostMonthly: isFiniteNumber(value.waterCostMonthly)
        ? value.waterCostMonthly
        : null,
      additionalHousingCostMonthly: isFiniteNumber(
        value.additionalHousingCostMonthly,
      )
        ? value.additionalHousingCostMonthly
        : null,
      extraLabel:
        typeof value.extraLabel === "string" && value.extraLabel.trim()
          ? value.extraLabel
          : null,
      extraCostMonthly: isFiniteNumber(value.extraCostMonthly)
        ? value.extraCostMonthly
        : null,
    };
  } catch {
    return null;
  }
}

export function clearHouseholdCostTransfer(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(storageKey);
  } catch {
    // No action is required if session storage is unavailable.
  }
}

export function saveHouseholdHeatingTransfer(
  transfer: HouseholdHeatingTransfer,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(heatingStorageKey, JSON.stringify(transfer));
  } catch {
    // The calculator remains usable if session storage is unavailable.
  }
}

export function readHouseholdHeatingTransfer(): HouseholdHeatingTransfer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(heatingStorageKey);
    if (!raw) {
      return null;
    }

    const value = JSON.parse(raw) as Partial<HouseholdHeatingTransfer>;
    const energyTypes = ["gas", "heatingOil", "districtHeating", "heatPump"];
    if (
      !energyTypes.includes(String(value.energyType)) ||
      (value.area !== null &&
        value.area !== undefined &&
        !isFiniteNumber(value.area)) ||
      (value.annualConsumption !== null &&
        value.annualConsumption !== undefined &&
        !isFiniteNumber(value.annualConsumption))
    ) {
      return null;
    }

    const area = isFiniteNumber(value.area) ? value.area : null;
    const annualConsumption = isFiniteNumber(value.annualConsumption)
      ? value.annualConsumption
      : null;

    if (area === null && annualConsumption === null) {
      return null;
    }

    return {
      area,
      annualConsumption,
      energyType: value.energyType as HouseholdHeatingTransfer["energyType"],
    };
  } catch {
    return null;
  }
}

export function clearHouseholdHeatingTransfer(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(heatingStorageKey);
  } catch {
    // No action is required if session storage is unavailable.
  }
}

export function saveHouseholdElectricityTransfer(
  transfer: HouseholdElectricityTransfer,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      electricityStorageKey,
      JSON.stringify(transfer),
    );
  } catch {
    // The calculator remains usable if session storage is unavailable.
  }
}

export function readHouseholdElectricityTransfer(): HouseholdElectricityTransfer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(electricityStorageKey);
    if (!raw) {
      return null;
    }

    const value = JSON.parse(raw) as Partial<HouseholdElectricityTransfer>;
    if (!isFiniteNumber(value.annualConsumptionKwh)) {
      return null;
    }

    return {
      annualConsumptionKwh: value.annualConsumptionKwh,
    };
  } catch {
    return null;
  }
}

export function clearHouseholdElectricityTransfer(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(electricityStorageKey);
  } catch {
    // No action is required if session storage is unavailable.
  }
}

export function saveHouseholdWaterTransfer(
  transfer: HouseholdWaterTransfer,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(waterStorageKey, JSON.stringify(transfer));
  } catch {
    // The calculator remains usable if session storage is unavailable.
  }
}

export function readHouseholdWaterTransfer(): HouseholdWaterTransfer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(waterStorageKey);
    if (!raw) {
      return null;
    }

    const value = JSON.parse(raw) as Partial<HouseholdWaterTransfer>;
    if (!isFiniteNumber(value.annualConsumptionM3)) {
      return null;
    }

    return {
      annualConsumptionM3: value.annualConsumptionM3,
    };
  } catch {
    return null;
  }
}

export function clearHouseholdWaterTransfer(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(waterStorageKey);
  } catch {
    // No action is required if session storage is unavailable.
  }
}

export function saveHouseholdConsumptionTransfer(
  transfer: HouseholdConsumptionTransfer,
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.setItem(
      consumptionStorageKey,
      JSON.stringify(transfer),
    );
  } catch {
    // The calculator remains usable if session storage is unavailable.
  }
}

export function readHouseholdConsumptionTransfer(): HouseholdConsumptionTransfer | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(consumptionStorageKey);
    if (!raw) {
      return null;
    }

    const value = JSON.parse(raw) as Partial<HouseholdConsumptionTransfer>;
    const kinds = ["electricity", "heatPump", "gas", "heatingOil", "water"];
    const units = ["kWh", "Liter", "m³"];
    if (
      !kinds.includes(String(value.kind)) ||
      !units.includes(String(value.unit)) ||
      (value.area !== null &&
        value.area !== undefined &&
        !isFiniteNumber(value.area)) ||
      (value.annualConsumption !== null &&
        value.annualConsumption !== undefined &&
        !isFiniteNumber(value.annualConsumption))
    ) {
      return null;
    }

    const area = isFiniteNumber(value.area) ? value.area : null;
    const annualConsumption = isFiniteNumber(value.annualConsumption)
      ? value.annualConsumption
      : null;
    if (area === null && annualConsumption === null) {
      return null;
    }

    return {
      area,
      annualConsumption,
      kind: value.kind as HouseholdConsumptionKind,
      unit: value.unit as HouseholdConsumptionTransfer["unit"],
    };
  } catch {
    return null;
  }
}

export function clearHouseholdConsumptionTransfer(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.sessionStorage.removeItem(consumptionStorageKey);
  } catch {
    // No action is required if session storage is unavailable.
  }
}

function numberToInput(value: number | null): string {
  if (value === null) {
    return "";
  }

  return String(Math.round(value * 100) / 100);
}

export function applyHouseholdCostTransfer(
  current: HouseholdCostFields,
  transfer: HouseholdCostTransfer,
): HouseholdCostFields {
  return {
    rent:
      current.rent.trim() === ""
        ? numberToInput(transfer.rentMonthly)
        : current.rent,
    electricity:
      current.electricity.trim() === ""
        ? numberToInput(transfer.electricityCostMonthly)
        : current.electricity,
    heating:
      current.heating.trim() === ""
        ? numberToInput(transfer.heatingCostMonthly)
        : current.heating,
    water:
      current.water.trim() === ""
        ? numberToInput(transfer.waterCostMonthly)
        : current.water,
    additionalCosts:
      current.additionalCosts.trim() === ""
        ? numberToInput(transfer.additionalHousingCostMonthly)
        : current.additionalCosts,
    customLabel:
      current.customLabel.trim() === ""
        ? transfer.extraLabel ?? ""
        : current.customLabel,
    customCost:
      current.customCost.trim() === ""
        ? numberToInput(transfer.extraCostMonthly)
        : current.customCost,
  };
}

export function applyHouseholdHeatingTransfer(
  current: HouseholdHeatingFields,
  transfer: HouseholdHeatingTransfer,
  energyTypeTouched: boolean,
): HouseholdHeatingFields {
  return {
    area:
      current.area.trim() === ""
        ? numberToInput(transfer.area)
        : current.area,
    consumption:
      current.consumption.trim() === ""
        ? numberToInput(transfer.annualConsumption)
        : current.consumption,
    energyType:
      !energyTypeTouched ? transfer.energyType : current.energyType,
    period: current.period.trim() === "" ? "year" : current.period,
  };
}

export function applyHouseholdElectricityTransfer(
  current: HouseholdElectricityFields,
  transfer: HouseholdElectricityTransfer,
): HouseholdElectricityFields {
  return {
    consumption:
      current.consumption.trim() === ""
        ? numberToInput(transfer.annualConsumptionKwh)
        : current.consumption,
  };
}

export function applyHouseholdWaterTransfer(
  current: HouseholdWaterFields,
  transfer: HouseholdWaterTransfer,
): HouseholdWaterFields {
  return {
    consumption:
      current.consumption.trim() === ""
        ? numberToInput(transfer.annualConsumptionM3)
        : current.consumption,
  };
}

export function applyHouseholdConsumptionTransfer(
  current: HouseholdConsumptionFields,
  transfer: HouseholdConsumptionTransfer,
  kindTouched: boolean,
): HouseholdConsumptionFields {
  return {
    area:
      current.area.trim() === ""
        ? numberToInput(transfer.area)
        : current.area,
    consumption:
      current.consumption.trim() === ""
        ? numberToInput(transfer.annualConsumption)
        : current.consumption,
    kind: kindTouched ? current.kind : transfer.kind,
    unit: kindTouched ? current.unit : transfer.unit,
    period: current.period.trim() === "" ? "year" : current.period,
  };
}
