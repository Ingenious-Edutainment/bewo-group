import type { UviGrade } from "../utils/uviEngine";
import type { HouseholdReport } from "./householdAccount";
import type { RiskCategory, RiskDriver, RiskLevel, RiskTrend } from "../utils/householdRiskEngine";
import type { SustainabilityGrade } from "../utils/householdSustainabilityEngine";
import type { DnaFactor, DnaProfile } from "../utils/householdDnaEngine";
import type { AdvisorPriority, AdvisorRecommendation } from "../utils/householdAdvisorEngine";
import type { StrategyProfile, StrategyStep } from "../utils/householdStrategyEngine";
import type { ScoreDriver } from "../utils/scoreExplainabilityEngine";
import type { BenchmarkClass, BenchmarkFactor } from "../utils/householdBenchmarkEngine";
import type { OpportunityCategory, OpportunityRoadmap } from "../utils/householdOpportunityEngine";
import type { ScenarioMetric, ScenarioType } from "../utils/scenarioLabEngine";
import type { WorkspacePriority, WorkspaceReadiness, WorkspaceStatus } from "../utils/householdWorkspaceEngine";

export type DataSource = "manual" | "smart-meter" | "utility-provider" | "imported" | "generated";
export type DeviceStatus = "not-connected" | "prepared" | "connected";

export type HouseholdProfile = {
  householdId: string | null;
  userId: string | null;
  area: number | null;
  residents: number | null;
};

export type HouseholdDevice = {
  id: string;
  label: string;
  status: DeviceStatus;
  isDemo: boolean;
};

export type MeterConnection = {
  status: DeviceStatus;
  lastImport: string | null;
  source: DataSource | null;
};

export type HouseholdAsset = {
  id: string;
  label: string;
  deviceIds: string[];
};

export type EnergySource = {
  kind: "electricity" | "gas" | "heating-oil" | "district-heating" | "heat-pump" | "solar";
  source: DataSource;
};

export type HouseholdSnapshot = {
  month: string;
  year: number | null;
  source: DataSource;
  uvi: number;
  healthScore: number | null;
  riskScore: number | null;
  riskTrend: RiskTrend | null;
  riskDrivers: RiskDriver[] | null;
  sustainabilityTrend: RiskTrend | null;
  dnaTrend: RiskTrend | null;
  advisorTrend: RiskTrend | null;
  strategyTrend: RiskTrend | null;
  scoreChanges: Record<string, number> | null;
  scoreReasons: string[] | null;
  benchmarkTrend: RiskTrend | null;
  opportunityTrend: RiskTrend | null;
  scenarioTrend: RiskTrend | null;
  workspaceTrend: RiskTrend | null;
  grade: UviGrade;
  housing: number;
  energy: number;
  water: number;
  total: number;
  consumption: { electricityKwh: number | null; heating: number | null; waterM3: number | null } | null;
  reports: HouseholdReport[];
};

export type DigitalTwinAssessment = {
  digitalTwinScore: number | null;
  deviceCoverage: number | null;
  dataCoverage: number | null;
  meterReadiness: number | null;
  integrationReadiness: number | null;
  connectedDevices: number | null;
  dataQuality: number | null;
  riskProfile: RiskDriver[] | null;
  riskCategory: RiskCategory | null;
  riskLevel: RiskLevel | null;
  sustainabilityScore: number | null;
  sustainabilityGrade: SustainabilityGrade | null;
  futureReadiness: number | null;
  resourceEfficiency: number | null;
  dnaScore: number | null;
  dnaProfile: DnaProfile | null;
  dnaStrengths: DnaFactor[] | null;
  dnaWeaknesses: DnaFactor[] | null;
  advisorScore: number | null;
  advisorPriority: AdvisorPriority | null;
  advisorActions: AdvisorRecommendation[] | null;
  advisorBenefits: string[] | null;
  strategyProfile: StrategyProfile | null;
  strategyGoals: string[] | null;
  strategyRoadmap: StrategyStep[] | null;
  strategyOpportunities: string[] | null;
  strategyRisks: string[] | null;
  scoreDrivers: ScoreDriver[] | null;
  positiveDrivers: ScoreDriver[] | null;
  negativeDrivers: ScoreDriver[] | null;
  neutralDrivers: ScoreDriver[] | null;
  benchmarkClass: BenchmarkClass | null;
  benchmarkStrengths: BenchmarkFactor[] | null;
  benchmarkPotentials: BenchmarkFactor[] | null;
  benchmarkInsights: string[] | null;
  opportunityAreas: OpportunityCategory[] | null;
  opportunityPriority: number | null;
  opportunityInsights: string[] | null;
  opportunityRoadmap: OpportunityRoadmap | null;
  scenarioType: ScenarioType | null;
  scenarioImpact: Record<string, number> | null;
  scenarioResults: ScenarioMetric[] | null;
  scenarioInsights: string[] | null;
  workspaceStatus: WorkspaceStatus | null;
  workspaceHighlights: string[] | null;
  workspacePriorities: WorkspacePriority[] | null;
  workspaceReadiness: WorkspaceReadiness | null;
};
