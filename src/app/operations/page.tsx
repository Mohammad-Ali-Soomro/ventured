import * as React from "react";
import {
  getConnectors,
  getOperationsAuditLog,
  getDataQualityIssues,
  getDepartments,
} from "@/server/operations/store";
import { OperationsClientView } from "@/components/domain/operations/OperationsClientView";

export const metadata = {
  title: "Operations & Governance | Ventured",
  description: "System observability, data pipelines, audit logs, and institutional scorecards.",
};

export default async function OperationsPage() {
  const [connectors, auditLogs, qualityIssues, departments] =
    await Promise.all([
      getConnectors(),
      getOperationsAuditLog(),
      getDataQualityIssues(),
      getDepartments(),
    ]);

  return (
    <OperationsClientView
      connectors={connectors}
      auditLogs={auditLogs}
      qualityIssues={qualityIssues}
      departments={departments}
    />
  );
}
