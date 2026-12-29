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

const storageKey = "bewo-household-cost-transfer";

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
