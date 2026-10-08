import * as React from "react";
import { FinanceClientView } from "@/components/domain/finance/FinanceClientView";

export const metadata = {
  title: "Finance & Royalties | Ventured",
  description: "Money status discipline, 8 financial states, and audited licensee royalty reconciliation.",
};

export default function FinancePage() {
  return <FinanceClientView />;
}
