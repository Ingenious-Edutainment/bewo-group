export type ElectricityMeterPeriod = "monthly" | "yearly";

export type ElectricityMeterCosts = {
  monthly: number;
  yearly: number;
};

export function calculateElectricityMeterCosts(
  amountInput: string,
  period: ElectricityMeterPeriod,
): ElectricityMeterCosts | null {
  if (amountInput.trim() === "") {
    return { monthly: 0, yearly: 0 };
  }

  const amount = Number(amountInput);
  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }

  if (period === "monthly") {
    return {
      monthly: amount,
      yearly: amount * 12,
    };
  }

  return {
    monthly: amount / 12,
    yearly: amount,
  };
}
