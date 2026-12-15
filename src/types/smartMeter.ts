import type { DeviceStatus as TwinDeviceStatus } from "./digitalTwin";

export type DeviceStatus = TwinDeviceStatus;
export type ImportSource = "manual" | "smart-meter" | "utility-provider" | "csv-import" | "generated";
export type ImportStatus = "not-available" | "ready" | "importing" | "complete" | "error";
export type ReadingFrequency = "realtime" | "daily" | "weekly" | "monthly";
export type DataQuality = "no-data" | "partial" | "complete";

export type SmartMeter = {
  id: string;
  label: string;
  status: DeviceStatus;
  isDemo: boolean;
};

export type MeterReading = {
  deviceId: string;
  timestamp: string;
  value: number;
  unit: string;
  source: ImportSource;
};
