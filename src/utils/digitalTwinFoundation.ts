import { calculateUviScore, type UviInput } from "./uviEngine";
import type { DataSource, DigitalTwinAssessment, HouseholdDevice, HouseholdProfile, MeterConnection } from "../types/digitalTwin";
import { getSupportedDevices } from "./smartMeterHub";

export function createDigitalTwinOverview(input: UviInput | null) {
  if (input) calculateUviScore(input);
  const profile: HouseholdProfile = {
    householdId: null,
    userId: null,
    area: input?.area ?? null,
    residents: input?.people ?? null,
  };
  const devices: HouseholdDevice[] = getSupportedDevices();
  const dataSources: DataSource[] = input ? ["manual", "generated"] : [];
  const meter: MeterConnection = { status: "prepared", lastImport: null, source: null };
  const assessment: DigitalTwinAssessment = {
    digitalTwinScore: null,
    deviceCoverage: null,
    dataCoverage: null,
    meterReadiness: null,
    integrationReadiness: null,
    connectedDevices: null,
    dataQuality: null,
    riskProfile: null,
    riskCategory: null,
    riskLevel: null,
    sustainabilityScore: null,
    sustainabilityGrade: null,
    futureReadiness: null,
    resourceEfficiency: null,
    dnaScore: null,
    dnaProfile: null,
    dnaStrengths: null,
    dnaWeaknesses: null,
    advisorScore: null,
    advisorPriority: null,
    advisorActions: null,
    advisorBenefits: null,
    strategyProfile: null,
    strategyGoals: null,
    strategyRoadmap: null,
    strategyOpportunities: null,
    strategyRisks: null,
    scoreDrivers: null,
    positiveDrivers: null,
    negativeDrivers: null,
    neutralDrivers: null,
    benchmarkClass: null,
    benchmarkStrengths: null,
    benchmarkPotentials: null,
    benchmarkInsights: null,
    opportunityAreas: null,
    opportunityPriority: null,
    opportunityInsights: null,
    opportunityRoadmap: null,
    scenarioType: null,
    scenarioImpact: null,
    scenarioResults: null,
    scenarioInsights: null,
    workspaceStatus: null,
    workspaceHighlights: null,
    workspacePriorities: null,
    workspaceReadiness: null,
  };
  return { profile, devices, dataSources, meter, assessment, accountStatus: "not-created" as const };
}
