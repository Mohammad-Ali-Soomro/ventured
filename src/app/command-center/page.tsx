import * as React from "react";
import {
  getCommandCenterBannerData,
  getPipelineAtRisk,
  getDecisionQueue,
  getDeadlines30_60_90,
  getCommercialMovement,
  getPortfolioCoverage,
  getAutomationHealth,
  getPortfolioHealthMap,
  getDealFunnel,
  getDeadlinesList,
  getMarketRadarAlerts,
  getAgentExceptions,
} from "@/server/queries/commandCenter";
import { CommandCenterBanner } from "@/components/domain/command/CommandCenterBanner";
import { CommandCenterStatsGrid } from "@/components/domain/command/CommandCenterStatsGrid";
import { PortfolioHealthMap } from "@/components/domain/command/PortfolioHealthMap";
import { DealFunnelPanel } from "@/components/domain/command/DealFunnelPanel";
import { DeadlinesPanel } from "@/components/domain/command/DeadlinesPanel";
import { MarketRadarAlertsPanel } from "@/components/domain/command/MarketRadarAlertsPanel";
import { AgentExceptionFeed } from "@/components/domain/command/AgentExceptionFeed";

export default async function CommandCenterPage() {
  const [
    bannerData,
    pipelineAtRisk,
    decisionQueue,
    deadlinesData,
    commercialMovement,
    portfolioCoverage,
    automationHealth,
    portfolioHealth,
    dealFunnel,
    deadlinesList,
    marketAlerts,
    agentExceptions,
  ] = await Promise.all([
    getCommandCenterBannerData(),
    getPipelineAtRisk(),
    getDecisionQueue(),
    getDeadlines30_60_90(),
    getCommercialMovement(),
    getPortfolioCoverage(),
    getAutomationHealth(),
    getPortfolioHealthMap(),
    getDealFunnel(),
    getDeadlinesList(),
    getMarketRadarAlerts(),
    getAgentExceptions(),
  ]);

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Cinematic Banner (Tall, Ken Burns, Navy Fade, Live Sources) */}
      <CommandCenterBanner data={bannerData} />

      {/* 2. Content Sections Overlapping Banner Bottom by 48px (-mt-12) */}
      <div className="-mt-12 relative z-10 space-y-6 px-1 sm:px-2 md:px-3">
        {/* 6-Card Responsive Grid */}
        <CommandCenterStatsGrid
          pipelineAtRisk={pipelineAtRisk}
          decisionQueue={decisionQueue}
          deadlines={deadlinesData}
          commercialMovement={commercialMovement}
          portfolioCoverage={portfolioCoverage}
          automationHealth={automationHealth}
        />

        {/* Main Operational Panels: Two-Column Desktop Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column: Visual Overview */}
          <div className="space-y-6">
            <PortfolioHealthMap brands={portfolioHealth} />
            <DealFunnelPanel data={dealFunnel} />
          </div>

          {/* Right Column: Timelines, Ingestion Alerts & Agent Telemetry */}
          <div className="space-y-6">
            <DeadlinesPanel deadlines={deadlinesList} />
            <MarketRadarAlertsPanel alerts={marketAlerts} />
            <AgentExceptionFeed exceptions={agentExceptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
