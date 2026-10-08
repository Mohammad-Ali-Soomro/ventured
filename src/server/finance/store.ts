import {
  type RoyaltyStatementPreview,
  MONEY_STATES_CATALOG,
  type MoneyStateDefinition,
} from "@/types/finance";

export async function getMoneyStatesDefinitions(): Promise<MoneyStateDefinition[]> {
  return [...MONEY_STATES_CATALOG];
}

export async function getRoyaltyStatements(): Promise<RoyaltyStatementPreview[]> {
  // Empty state by design: Rule 5 and prompt requirement:
  // "Royalty periods appear once agreements and statements are connected."
  return [];
}
