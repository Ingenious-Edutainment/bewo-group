import type { DataQuality, ImportSource, ImportStatus, ReadingFrequency, SmartMeter } from "../types/smartMeter";

const deviceLabels = [
  "Stromzähler", "Gaszähler", "Wasserzähler", "Wärmepumpe",
  "Photovoltaik", "Batteriespeicher", "Wallbox",
] as const;
const sources: readonly ImportSource[] = ["manual", "smart-meter", "utility-provider", "csv-import", "generated"];
const frequencies: readonly { value: ReadingFrequency; label: string }[] = [
  { value: "realtime", label: "Echtzeit" },
  { value: "daily", label: "Täglich" },
  { value: "weekly", label: "Wöchentlich" },
  { value: "monthly", label: "Monatlich" },
];

export function getSupportedDevices(): SmartMeter[] {
  return deviceLabels.map((label, index) => ({
    id: `demo-${index + 1}`,
    label,
    status: "not-connected",
    isDemo: true,
  }));
}

export function getSupportedSources(): ImportSource[] {
  return [...sources];
}

export function generateMeterStatus(): { readiness: "prepared"; importStatus: ImportStatus; frequencies: { value: ReadingFrequency; label: string }[] } {
  return {
    readiness: "prepared",
    importStatus: "not-available",
    frequencies: frequencies.map((frequency) => ({ ...frequency })),
  };
}

export function generateImportPreview() {
  return {
    steps: ["Gerät", "Import", "Prüfung", "Timeline", "UVI", "Report"],
    available: false,
  };
}

export function generateDataQualityReport(): { status: DataQuality; readingCount: number } {
  return { status: "no-data", readingCount: 0 };
}
