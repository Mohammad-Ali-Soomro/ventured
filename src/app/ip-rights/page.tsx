import * as React from "react";
import { getIpMatters } from "@/server/ip/store";
import { getPortfolioMatrix } from "@/server/queries/portfolio";
import { IpRightsClientView } from "@/components/domain/ip/IpRightsClientView";

export const metadata = {
  title: "IP & Rights Docket | Ventured",
  description: "Registered trademark docket, renewal deadlines, and rights availability matrix.",
};

export default async function IpRightsPage() {
  const [matters, matrix] = await Promise.all([
    getIpMatters(),
    getPortfolioMatrix(),
  ]);

  return <IpRightsClientView matters={matters} matrix={matrix} />;
}
