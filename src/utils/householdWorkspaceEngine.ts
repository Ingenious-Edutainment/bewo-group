import type { AdvisorRecommendation } from "./householdAdvisorEngine";
import type { OpportunityAssessment } from "./householdOpportunityEngine";
import type { StrategyStep } from "./householdStrategyEngine";

export type WorkspaceSnapshot = {
  uvi: number;
  health: number;
  risk: number;
  sustainability: number;
  benchmark: number;
  benchmarkClass: string;
};

export type WorkspacePriority = {
  source: "Opportunity" | "Advisor" | "Strategy";
  title: string;
  detail: string;
};

export type WorkspaceStatus = {
  householdAnalyzed: boolean;
  reportAvailable: boolean;
  benchmarkAvailable: boolean;
  opportunitiesAvailable: boolean;
  scenarioLabAvailable: boolean;
};

export type WorkspaceReadiness = {
  dashboard: "ready" | "not-ready";
  report: "ready" | "not-ready";
  benchmark: "ready" | "not-ready";
  smartMeter: "prepared" | "no-data";
};

export type WorkspaceOverview = {
  status: WorkspaceStatus;
  readiness: WorkspaceReadiness;
  profileComplete: boolean;
  highlights: string[];
  priorities: WorkspacePriority[];
  snapshot: WorkspaceSnapshot;
  modules: { name: string; available: boolean }[];
};

export type WorkspaceOverviewInput = {
  snapshot: WorkspaceSnapshot;
  opportunities: OpportunityAssessment | null;
  advisorActions: readonly AdvisorRecommendation[];
  strategyRoadmap: readonly StrategyStep[];
  profileComplete: boolean;
  scenarioLabAvailable: boolean;
};

export function buildWorkspaceStatus(
  status: WorkspaceStatus,
): WorkspaceStatus {
  return { ...status };
}

export function buildWorkspaceHighlights(
  snapshot: WorkspaceSnapshot,
  opportunities: OpportunityAssessment | null,
  strategyRoadmap: readonly StrategyStep[],
): string[] {
  return [
    `Health Score: ${snapshot.health}/100`,
    `Nachhaltigkeit: ${snapshot.sustainability}/100`,
    `Risk Score: ${snapshot.risk}/100`,
    opportunities
      ? `Opportunity vorhanden: ${opportunities.topOpportunity.title}`
      : "Opportunity-Einordnung noch nicht verfügbar",
    strategyRoadmap.length
      ? `Strategy definiert: ${strategyRoadmap[0].category}`
      : "Strategy noch nicht verfügbar",
  ];
}

export function buildWorkspacePriorities(
  opportunities: OpportunityAssessment | null,
  advisorActions: readonly AdvisorRecommendation[],
  strategyRoadmap: readonly StrategyStep[],
): WorkspacePriority[] {
  const priorities: WorkspacePriority[] = [];
  const opportunity = opportunities?.opportunities[0];
  if (opportunity) {
    priorities.push({
      source: "Opportunity",
      title: opportunity.title,
      detail: opportunity.action,
    });
  }
  const advisor = advisorActions[0];
  if (advisor) {
    priorities.push({
      source: "Advisor",
      title: advisor.category,
      detail: advisor.action,
    });
  }
  const strategy = strategyRoadmap[0];
  if (strategy) {
    priorities.push({
      source: "Strategy",
      title: strategy.category,
      detail: strategy.action,
    });
  }
  return priorities;
}

export function buildWorkspaceOverview(
  input: WorkspaceOverviewInput,
): WorkspaceOverview {
  const status = buildWorkspaceStatus({
    householdAnalyzed: input.profileComplete,
    reportAvailable: input.profileComplete,
    benchmarkAvailable: input.profileComplete,
    opportunitiesAvailable: input.opportunities !== null,
    scenarioLabAvailable: input.scenarioLabAvailable,
  });
  const readiness: WorkspaceReadiness = {
    dashboard: status.householdAnalyzed ? "ready" : "not-ready",
    report: status.reportAvailable ? "ready" : "not-ready",
    benchmark: status.benchmarkAvailable ? "ready" : "not-ready",
    smartMeter: "prepared",
  };
  const modules = [
    "UVI",
    "Health",
    "Risk",
    "Sustainability",
    "DNA",
    "Advisor",
    "Strategy",
    "Benchmark",
    "Opportunity",
    "Scenario Lab",
  ].map((name) => ({
    name,
    available:
      name === "Opportunity"
        ? status.opportunitiesAvailable
        : name === "Scenario Lab"
          ? status.scenarioLabAvailable
          : status.householdAnalyzed,
  }));
  return {
    status,
    readiness,
    profileComplete: input.profileComplete,
    highlights: buildWorkspaceHighlights(
      input.snapshot,
      input.opportunities,
      input.strategyRoadmap,
    ),
    priorities: buildWorkspacePriorities(
      input.opportunities,
      input.advisorActions,
      input.strategyRoadmap,
    ),
    snapshot: input.snapshot,
    modules,
  };
}
