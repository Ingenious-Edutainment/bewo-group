import type { HouseholdSnapshot } from "./digitalTwin";

export type TimelineEntry = HouseholdSnapshot;

export type MeterSource = {
  id: string;
  kind: "electricity" | "heating" | "water";
  lastImport: string | null;
  importStatus: "not-connected" | "ready" | "error";
};

export type HouseholdTimeline = {
  householdId: string | null;
  userId: string | null;
  timelineEntries: TimelineEntry[];
  smartMeterReady: boolean;
  meterSources: MeterSource[];
  supportedMeters: MeterSource["kind"][];
  lastImport: string | null;
  importStatus: MeterSource["importStatus"];
  lastReportDate: string | null;
  currentUvi: number;
  previousUvi: number;
};

export type HouseholdReport = {
  reportVersion: string;
  reportGeneratedAt: string;
  householdId: string | null;
  userId: string | null;
};

export type HouseholdAccount = {
  householdId: string;
  userId: string;
  timeline: HouseholdTimeline;
  reports: HouseholdReport[];
};
