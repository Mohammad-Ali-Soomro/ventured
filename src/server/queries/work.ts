import {
  getAllWorkItems,
  getPendingApprovalsForOwner,
  getWorkStatsStore,
  getWorkItemById,
} from "@/server/work/store";
import type { WorkItem, WorkItemKind, WorkStats } from "@/types/work";

export async function getWorkItems(kind?: WorkItemKind): Promise<WorkItem[]> {
  return getAllWorkItems(kind);
}

export async function getPendingOwnerApprovals(): Promise<WorkItem[]> {
  return getPendingApprovalsForOwner();
}

export async function getWorkStats(): Promise<WorkStats> {
  return getWorkStatsStore();
}

export async function getWorkItemDetail(id: string): Promise<WorkItem | null> {
  return getWorkItemById(id);
}
